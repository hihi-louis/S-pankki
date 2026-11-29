import art from "../assets/welcome-illustration.svg";

/**
 * Welcome-screen illustration: a person on a chair looking at a big phone. The phone shows a small version of the app
 * (a ring with the safe-to-spend amount, the daily figure, a bar of the three baskets and the Ask Sipi button). Twinkling sparkles are drawn on top in the app's colours.
 * Decorative only. The picture is "Payment Information" by Storyset (Freepik), edited here: the phone screen was replaced.
 */
const SPARKLE = "M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z";

const STARS: { x: number; y: number; s: number; color: string; d: 1 | 2 | 3 }[] = [
  { x: 112, y: 40, s: 1.3, color: "#00a1c5", d: 1 },
  { x: 40, y: 150, s: 0.9, color: "#007841", d: 2 },
  { x: 478, y: 150, s: 1.1, color: "#cf8300", d: 3 },
  { x: 30, y: 290, s: 1.2, color: "#00a1c5", d: 2 },
  { x: 480, y: 330, s: 0.8, color: "#007841", d: 1 },
  { x: 250, y: 26, s: 0.9, color: "#cf8300", d: 3 },
  { x: 470, y: 60, s: 1, color: "#00a1c5", d: 2 },
];

export function FinanceIllustration() {
  return (
    <div className="finance-art" aria-hidden="true">
      <img src={art} alt="" draggable={false} />
      <svg viewBox="0 0 500 500" focusable="false">
        {STARS.map((st, i) => (
          <path key={i} className={`fa-twinkle fa-d${st.d}`} transform={`translate(${st.x} ${st.y}) scale(${st.s})`} d={SPARKLE} fill={st.color} />
        ))}
      </svg>
    </div>
  );
}
