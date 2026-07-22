export default function BookCover({ title, author, color, className = '' }) {
  return (
    <div
      className={`relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-sm p-4 text-mist-50 shadow-md ${className}`}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      <div className="absolute inset-y-0 left-0 w-1.5 bg-black/20" />
      <p className="font-display text-lg font-semibold leading-snug">{title}</p>
      <p className="text-xs uppercase tracking-wider text-white/75">{author}</p>
    </div>
  )
}
