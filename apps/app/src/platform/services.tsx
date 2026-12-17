import { DEMO, DEMO_ACCOUNTS, IdbKv, LocalOrgAdmin, LocalSafeguarding, LocalStore, LocalTeamSharing, type TeamSharing, prune, seedDemo, sync, type Account, type ConsentRecord, type Learner, type OrgAdmin, type Safeguarding, type SyncResult } from "@tl/data";
import { createContext, useContext, type ReactNode } from "react";
import { DemoAuth, type AuthAdapter } from "./auth";
import { removeDeviceLearner } from "./learner-lock";

// The composition root: the only place that decides between demo mode (no server, data on this device) and the
// real backend. Modules get everything through useServices(), so they never know which one is in use.
export interface Services {
  mode: "demo" | "supabase";
  store: LocalStore;
  auth: AuthAdapter;
  /** Sends the outbox and fetches changes. Does nothing in demo mode. */
  syncNow(): Promise<SyncResult | null>;
  /** Safeguarding concerns for a designated safeguarding lead. */
  safeguarding(me: Account): Safeguarding;
  /** The organisation admin's totals and staff. */
  admin(me: Account): OrgAdmin;
  /** A family adds teachers and specialists to their child's team, and takes them off. */
  team(me: Account): TeamSharing;
  /** A parent or guardian adds their child. Needs the server (it decides the learner's id and links the guardian). */
  /** Adds a child and returns their learner ID. */
  registerLearner(me: Account, child: NewLearner): Promise<string>;
  /** A parent or guardian deletes their child's profile and everything about them. Needs the server. */
  deleteLearner(me: Account, learnerId: string): Promise<void>;
  /** CR-1: the family withdraws consent: no new records, and the team loses access. Needs the server. */
  withdrawConsent(me: Account, learnerId: string, reason: string): Promise<void>;
  /** CR-1: the family gives consent again, or re-confirms it with the current wording. Needs the server. */
  giveConsent(me: Account, learnerId: string, consent: GivenConsent): Promise<void>;
}
/** What the guardian agreed to, and which version of the wording they saw (apps/app/src/modules/privacy/wording.ts). */
export interface GivenConsent { relationship: string; purposes: string[]; wording: string }
export interface NewLearner { nickname: string; cohort: Learner["cohort"]; curriculum: string; level: string; consent: GivenConsent }

export async function createServices(env: ImportMetaEnv = import.meta.env, store = new LocalStore(new IdbKv())): Promise<Services> {
  const url = env.VITE_SUPABASE_URL, key = env.VITE_SUPABASE_ANON_KEY;
  if (url && key) {
    const link = linkError();
    // Loaded only when connected, so demo and offline try-outs don't download the server library.
    const [{ createClient }, { SupabaseTransport, SupabaseSafeguarding, SupabaseOrgAdmin, SupabaseTeamSharing }, { SupabaseAuth }] = await Promise.all([import("@supabase/supabase-js"), import("@tl/data/supabase"), import("./supabase-auth")]);
    const client = createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    const transport = new SupabaseTransport(client);
    const syncNow = async () => { const { session } = (await client.auth.getSession()).data; return session ? sync(store, transport, session.user.id) : null; };
    const registerLearner = async (_me: Account, c: NewLearner) => {
      const { data, error } = await client.rpc("register_learner", { p_nickname: c.nickname, p_cohort: c.cohort, p_curriculum: c.curriculum, p_level: c.level, p_consent: c.consent });
      if (error) throw new Error(navigator.onLine ? error.message : "Adding a child needs an internet connection. Please try again when you're online.");
      await syncNow();
      return data as string;
    };
    const deleteLearner = async (_me: Account, id: string) => {
      const { error } = await client.rpc("delete_learner", { p_learner: id });
      if (error) throw new Error(error.code === "PGRST202" ? "Deleting a profile isn't switched on yet. The project owner needs to apply one database change (supabase/migrations/20261112120000_delete_learner.sql)."
        : navigator.onLine ? error.message : "Deleting a profile needs an internet connection. Please try again when you're online.");
      await forget(store, id);
      await syncNow();
    };
    const online = (what: string) => (error: { message: string } | null) => {
      if (error) throw new Error(navigator.onLine ? error.message : `${what} needs an internet connection. Please try again when you're online.`);
    };
    const withdrawConsent = async (_me: Account, id: string, reason: string) => {
      online("Withdrawing consent")((await client.rpc("withdraw_consent", { p_learner: id, p_reason: reason })).error);
      await syncNow();
    };
    const giveConsent = async (_me: Account, id: string, consent: GivenConsent) => {
      online("Giving consent")((await client.rpc("give_consent", { p_learner: id, p_consent: consent })).error);
      await syncNow();
    };
    return { mode: "supabase", store, auth: new SupabaseAuth(client, store, syncNow, link), syncNow, safeguarding: () => new SupabaseSafeguarding(client), admin: me => new SupabaseOrgAdmin(client, me.orgId ?? ""), team: () => new SupabaseTeamSharing(client), registerLearner, deleteLearner, withdrawConsent, giveConsent };
  }
  const accounts = await store.accounts();
  if (!accounts.length) await seedDemo(store);
  else if (!accounts.some(a => a.id === DEMO.teacher)) {
    // Older demos keep their existing sharing choices. The family can invite teacher@example.org.
    await store.receive("accounts", DEMO_ACCOUNTS.filter(a => a.id === DEMO.teacher));
  }
  // Demo mode mirrors the server: consent records on the device only.
  const record = (learnerId: string, me: Account, c: GivenConsent) => store.receive("consent_records", [{ id: crypto.randomUUID(), learnerId, givenBy: me.name,
    relationship: c.relationship as ConsentRecord["relationship"], purposes: c.purposes, wording: c.wording, givenAt: new Date().toISOString(), withdrawnAt: null }]);
  const guardianOf = async (me: Account, id: string) => {
    const L = (await store.kv.all("learners")).find(x => x.id === id);
    if (!L || !L.guardianIds.includes(me.id)) throw new Error("Only the child's parent or guardian can change consent");
    return L;
  };
  const closeRecords = async (id: string, reason: string) => store.receive("consent_records", (await store.kv.all("consent_records"))
    .filter(r => r.learnerId === id && !r.withdrawnAt).map(r => ({ ...r, withdrawnAt: new Date().toISOString(), withdrawalReason: reason })));
  const registerLearner = async (me: Account, { consent, ...c }: NewLearner) => {
    const id = crypto.randomUUID();
    await store.receive("learners", [{ id, orgId: me.orgId ?? "", ...c, guardianIds: [me.id], team: [],
      consent: { guardian: true, support: false, share: false, health: false, law: "POPIA", updatedAt: new Date().toISOString() } }]);
    await record(id, me, consent);
    return id;
  };
  const withdrawConsent = async (me: Account, id: string, reason: string) => {
    const L = await guardianOf(me, id);
    await closeRecords(id, reason);
    await store.receive("learners", [{ ...L, team: [], consent: { ...L.consent, share: false, support: false, health: false, updatedAt: new Date().toISOString() } }]);
  };
  const giveConsent = async (me: Account, id: string, consent: GivenConsent) => {
    await guardianOf(me, id);
    await closeRecords(id, "replaced by a newer consent");
    await record(id, me, consent);
  };
  const deleteLearner = async (me: Account, id: string) => {
    const L = (await store.kv.all("learners")).find(x => x.id === id);
    if (!L || !L.guardianIds.includes(me.id)) throw new Error("Only the child's parent or guardian can delete their profile");
    await forget(store, id);
  };
  return { mode: "demo", store, auth: new DemoAuth(store), syncNow: async () => null, safeguarding: me => new LocalSafeguarding(store, me), admin: me => new LocalOrgAdmin(store, me), team: me => new LocalTeamSharing(store, me), registerLearner, deleteLearner, withdrawConsent, giveConsent };
}

/** An email link that didn't work comes back with the reason in the address. Read it, then tidy the address. */
function linkError(): string | null {
  if (typeof location === "undefined") return null;
  const q = new URLSearchParams(location.hash.slice(1) + "&" + location.search.slice(1));
  if (!q.get("error") && !q.get("error_code")) return null;
  history.replaceState(null, "", location.pathname);
  return q.get("error_code") === "otp_expired" || /expired|invalid/i.test(q.get("error_description") ?? "")
    ? "That sign-in link has already been used or has expired. Each link works once, within an hour. Sign in with your password, or ask for a new link and open the newest email."
    : `Signing in didn't work: ${q.get("error_description") ?? q.get("error")}. Please try again.`;
}

/** Removes a learner from this device: their records, and their picture password here. */
async function forget(store: LocalStore, id: string) {
  const learners = (await store.kv.all("learners")).map(l => l.id).filter(x => x !== id);
  await prune(store, { learners, health: learners }); // everyone else's records, health included, stay as they are
  await removeDeviceLearner(store.kv, id);
}

const ServicesContext = createContext<Services | null>(null);
export function ServicesProvider({ services, children }: { services: Services; children: ReactNode }) {
  return <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>;
}
export function useServices() {
  const s = useContext(ServicesContext);
  if (!s) throw new Error("useServices needs a ServicesProvider");
  return s;
}

// Who is signed in, shared by every module.
export interface Who { me: Account | null; setMe(a: Account | null): void }
export const WhoContext = createContext<Who>({ me: null, setMe() {} });
export const useWho = () => useContext(WhoContext);
