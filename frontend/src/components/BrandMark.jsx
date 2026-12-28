export default function BrandMark({ className = "", alt = "Logo BeSmart", variant = "dark" }) {
  return (
    <span
      className={`brand-mark isolate relative inline-flex items-center justify-center ${
        variant === "light" ? "brand-mark--light" : ""
      } ${className}`}
    >
      <img
        src="/besmart-mark.png"
        alt={alt}
        className="brand-mark-img relative z-10 h-full w-full object-contain"
      />
      <span aria-hidden="true" className="brand-mark-shine pointer-events-none absolute inset-0 z-20" />
    </span>
  );
}
