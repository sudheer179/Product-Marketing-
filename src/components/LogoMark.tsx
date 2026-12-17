// Brand mark: Sudheer's "S" beside two lanes that cross at the top.
// The lanes are the customer's journey; where they meet is the enquiry or sale.
export default function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="11" fill="#16070b" />
      <path d="M17.5 11.2C15.8 9.6 9.2 9.4 9.4 14.2c.2 4.4 8.6 4.6 8.6 10.2 0 5-6.6 5.4-9.4 3.4" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M22 32.5L29.6 8.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M33.5 32.5L26.4 8.5" stroke="#e0182d" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
