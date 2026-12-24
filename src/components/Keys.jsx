// Draws keyboard keys, for example: <Keys keys={['A', 'D']} />
export default function Keys({ keys, join, note }) {
  return (
    <span className="keys">
      {keys.map((key, index) => (
        <span key={key}>
          {join && index > 0 && <span className="keys-word">{join}</span>}
          <kbd>{key}</kbd>
        </span>
      ))}
      {note && <span className="keys-word">{note}</span>}
    </span>
  )
}
