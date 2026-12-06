export default function Segments<T extends string>({ options, value, onPick }: {
  options: { value: T; label: string }[]
  value: T
  onPick: (value: T) => void
}) {
  return <div className="seg-ctl" role="radiogroup">{options.map(item =>
    <button key={item.value} type="button" role="radio" aria-checked={value === item.value}
      className={value === item.value ? 'on' : ''} onClick={() => onPick(item.value)}>{item.label}</button>)}</div>
}
