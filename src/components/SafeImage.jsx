export default function SafeImage({ src, alt, className = '', fallbackClass = '' }) {
  return (
    <div className={`relative overflow-hidden bg-linear-to-br from-sage-mist via-[#dce8ea] to-[#c5d5d4] ${fallbackClass}`}>
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
      />
    </div>
  )
}
