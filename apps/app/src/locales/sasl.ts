// Add only partner-approved clips from the app's public/sasl directory, keyed by exact caption.
export const signedLines = new Map<string, string>();

export function signFor(text: string) {
  const file = signedLines.get(text);
  return file && /^[a-z0-9_-]+\.(mp4|webm)$/i.test(file) ? "/sasl/" + file : undefined;
}
