// A tent with one subject under it. Themes follow the brand book's colour pairings.
const THEMES = {
  onDarkGreen: ["#FFF8E7", "#F5B21A", "#FFF8E7", "#F5B21A"],
  onIndigoOrRed: ["#F5B21A", "#FFF8E7", "#F5B21A", "#FFF8E7"],
  onRed: ["#F5B21A", "#FFF8E7", "#FFF8E7", "#F5B21A"],
  onGold: ["#006B4F", "#1F3A8A", "#C8321F", "#1A1A1A", "#FFF8E7"],
  onLight: ["#006B4F", "#F5B21A", "#C8321F", "#1F3A8A", "#FFF8E7"],
};
export type Theme = keyof typeof THEMES;
export type Subject = "dot" | "in-person" | "in-coins" | "in-crate" | "in-pair" | "in-papers" | "in-mail" | "in-cal";

export function Drawing({ subject, theme }: { subject: Subject; theme: Theme }) {
  const style = Object.fromEntries(THEMES[theme].map((colour, i) => [`--${"abcde"[i]}`, colour]));
  return (
    <svg viewBox="0 0 264 250" aria-hidden="true" style={style}>
      <use href="#tent" />
      <use href={`#${subject}`} />
    </svg>
  );
}
