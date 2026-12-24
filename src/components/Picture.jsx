// A picture with a fixed size, so the page does not jump while it loads.
// Pictures load only when you scroll near them, except with "eager".
export default function Picture({ src, width, height, alt, eager = false, className }) {
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}
