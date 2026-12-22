// Small helpers for building terminal output lines. A command's run()
// returns an array of these plain objects — never raw HTML — so
// TerminalOutput can render everything through real, safe JSX elements.

export const text = (t, variant = "default") => ({ text: t, variant });
export const heading = (t) => ({ text: t, variant: "heading" });
export const muted = (t) => ({ text: t, variant: "muted" });
export const error = (t) => ({ text: t, variant: "error" });
export const success = (t) => ({ text: t, variant: "success" });
export const accent = (t) => ({ text: t, variant: "accent" });
export const blank = () => ({ text: "" });

// href present => rendered as a real <a>. External links get
// target=_blank + rel=noopener noreferrer automatically.
export const link = (label, href, opts = {}) => ({
  text: label,
  href,
  external: opts.external ?? (href ? href.startsWith("http") : false),
  download: opts.download ?? false,
});
