// Brand mark: two lanes that converge into a bright point.
// The path stands for the customer's journey; the spark is the enquiry or sale at the end of it.
export default function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="11" fill="#C8102E" />
      <path d="M10.5 32C13 24.5 16.5 19.5 19 15.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M29.5 32C27 24.5 23.5 19.5 21 15.5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M20 31v-2.6M20 25.2v-2.4" stroke="#fff" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 4.5l1.7 4.1 4.1 1.7-4.1 1.7L20 16.1l-1.7-4.1-4.1-1.7 4.1-1.7z" fill="#fff" />
    </svg>
  );
}
