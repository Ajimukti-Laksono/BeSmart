export default function BrandMark({ className = "", alt = "" }) {
  return (
    <span className={`brand-mark relative inline-block ${className}`}>
      <img src="/besmart-mark.png" alt={alt} className="h-full w-full object-contain" />
    </span>
  );
}
