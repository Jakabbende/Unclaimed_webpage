// Text on split-flap tiles, like an old departure board.
// "cells" adds empty tiles at the end so that all rows are equally long.
// Screen readers get the normal word, not single letters.
export default function FlapText({ text, cells = text.length, className = '' }) {
  const letters = text.toUpperCase().padEnd(cells).split('')
  return (
    <span className={`flaps ${className}`}>
      <span className="visually-hidden">{text}</span>
      {letters.map((letter, index) => (
        <span key={index} className="flap" aria-hidden="true" style={{ '--i': index }}>
          <span>{letter}</span>
        </span>
      ))}
    </span>
  )
}
