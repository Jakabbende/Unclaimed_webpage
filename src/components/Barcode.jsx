// Decoration only: stripes made from the letters of a name, so every tag looks different.
export default function Barcode({ text }) {
  let x = 0
  const bars = []
  for (const letter of (text + text).slice(0, 26)) {
    const code = letter.charCodeAt(0)
    const width = 1 + (code % 3)
    bars.push(<rect key={x} x={x} y="0" width={width} height="20" />)
    x += width + 1 + (code % 2)
  }
  return (
    <svg className="barcode" viewBox={`0 0 ${x} 20`} preserveAspectRatio="none" aria-hidden="true">
      {bars}
    </svg>
  )
}
