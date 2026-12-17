import { Button } from "@tl/ui";
import { PICTURES } from "../platform";
import "./pictures.css";

const eyes = <g fill="#301c26"><circle cx="24" cy="31" r="2.4"/><circle cx="40" cy="31" r="2.4"/></g>;
const muzzle = <><ellipse fill="#efd0ad" cx="32" cy="45" rx="13" ry="9"/><path stroke="#54313a" strokeWidth="3" strokeLinecap="round" d="M26 44v2m12-2v2"/></>;
const art = {
  lion: <><path fill="#ab4922" d="M32 2Q41 1 45 9Q60 9 57 24Q68 34 56 43Q55 57 43 56Q31 68 21 56Q7 56 8 43Q-4 33 7 24Q4 9 19 9Q24 1 32 2"/><g fill="#ffbf42"><circle cx="17" cy="21" r="7"/><circle cx="47" cy="21" r="7"/><circle cx="32" cy="33" r="18"/></g>{eyes}<ellipse cx="32" cy="41" rx="10" ry="7" fill="#fff0cb"/><path fill="#43252b" d="M26 36h12l-6 6z"/></>,
  elephant: <><path fill="#7887b2" d="M32 21C-10-15-5 66 19 48L32 40 45 48C69 66 74-15 32 21"/><circle cx="32" cy="29" r="19" fill="#acbada"/>{eyes}<path fill="none" stroke="#acbada" strokeWidth="11" strokeLinecap="round" d="M32 41Q30 63 45 53"/></>,
  giraffe: <><path stroke="#884625" strokeWidth="6" strokeLinecap="round" d="M25 17 22 6m17 11 3-11"/><path fill="#eca33c" d="M22 60V28Q4 26 5 12Q14 11 21 18Q32 9 43 18Q52 10 59 12Q58 26 42 28V60"/><ellipse cx="32" cy="33" rx="16" ry="19" fill="#ffbf54"/><path fill="#a25428" d="M27 15h11q-3 13-11 0M16 35l7 3-5 5M48 33l-7 4 5 5M22 54h8l-4 6h-4"/>{eyes}{muzzle}</>,
  tortoise: <><path stroke="#41603a" strokeWidth="9" d="M16 40v12m21-12v12"/><path fill="#78963e" d="M3 43Q6 4 31 13Q46 17 48 43Z"/><path fill="#405f35" d="M18 23l10-5 8 8-5 10H20zM6 38l8-12 3 12m18 0 4-9 6 9"/><circle cx="52" cy="34" r="10" fill="#99b64e"/><circle cx="54" cy="31" r="2.4"/></>,
  zebra: <><path fill="#352735" d="M21 23Q25 1 45 4L39 22"/><path fill="#fff8e9" stroke="#38283a" strokeWidth="2" d="M19 28Q5 25 7 9Q17 11 22 19Q32 13 42 19Q48 10 57 9Q59 25 45 28L44 45Q32 65 20 45Z"/><path fill="#38283a" d="M25 18l7 10 7-10M15 24l13 2-9-6M49 24l-13 2 9-6M18 34l9 3-8 3M46 34l-9 3 8 3"/>{eyes}{muzzle}</>,
  penguin: <><ellipse cx="32" cy="54" rx="19" ry="5" fill="#ea9022"/><path fill="#202a40" d="M15 24C14-2 50-2 49 24Q67 51 48 41Q45 59 32 55Q19 59 16 41Q-3 51 15 24"/><path fill="#fff8e9" d="M32 25C12 6 12 55 32 52C52 55 52 6 32 25"/>{eyes}<path fill="#ea9022" d="M25 35h14l-7 6z"/></>,
  tree: <><circle fill="#306647" cx="19" cy="30" r="16"/><circle fill="#52813e" cx="45" cy="30" r="16"/><circle fill="#81a34f" cx="32" cy="19" r="17"/><path fill="#844126" d="M25 60l4-19-11-12 12 7 2-17 3 21 12-10-12 16 4 14z"/></>,
  star: <path fill="#ffc634" stroke="#cb7517" strokeWidth="3" strokeLinejoin="round" d="M32 4l9 18 19 3-14 13 4 20-18-10-18 10 4-20L4 25l19-3z"/>,
  moon: <path fill="#ffdb79" stroke="#be7624" strokeWidth="3" strokeLinejoin="round" d="M40 5A27 27 0 1 0 58 41A25 25 0 0 1 40 5"/>,
};

export function Picture({ index }: { index: number }) {
  return <svg className="picture-key" aria-hidden="true" viewBox="0 0 64 64">{art[PICTURES[index]!]}</svg>;
}

export function PictureGrid({ pick }: { pick: (index: number) => Promise<void> }) {
  return <div className="picture-grid" role="group" aria-label="Pictures">
    {PICTURES.map((name, i) => <Button key={name} aria-label={name} onClick={() => void pick(i)}><Picture index={i}/>{name}</Button>)}
  </div>;
}
