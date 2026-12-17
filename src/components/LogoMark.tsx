// Brand mark: Sudheer's "S" beside two lanes that cross at the top.
// The lanes are the customer's journey; where they meet is the enquiry or sale.
// tone="red" is the alternate tile for social profile pictures and red backgrounds.
export const S_PATH = "M15.3 11.2C13.6 9.6 7 9.4 7.2 14.2c.2 4.4 8.6 4.6 8.6 10.2 0 5-6.6 5.4-9.4 3.4";

export default function LogoMark({ className = "h-9 w-9", tone = "dark" }: { className?: string; tone?: "dark" | "red" }) {
  const red = tone === "red";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      {red ? (
        <>
          <defs>
            <linearGradient id="lm-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e0182d" />
              <stop offset="1" stopColor="#a00c24" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill="url(#lm-red)" />
        </>
      ) : (
        <rect width="40" height="40" rx="11" fill="#16070b" />
      )}
      <path d={S_PATH} stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M23.4 32.5L31 8.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M34.9 32.5L27.8 8.5" stroke={red ? "#16070b" : "#e0182d"} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
