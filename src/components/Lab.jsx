const fmt = n => n.toLocaleString('en');

export default function Lab({controls, values, say, change}) {
  return <div id="lab">
    {controls.map(([id, label, min, max, step, , unit]) => max === undefined
      ? <label key={id} className="switch"><input id={id} type="checkbox" role="switch" checked={values[id]} onChange={e => change(id, e.target.checked)} />{label}</label>
      : <div key={id}><label htmlFor={id}>{label}<b>{fmt(values[id])}{unit === '%' ? '%' : unit && ' ' + unit}</b></label>
          <input id={id} type="range" min={min} max={max} step={step} value={values[id]} onChange={e => change(id, +e.target.value)} /></div>)}
    <p id="say" aria-live="polite">{say}</p>
  </div>;
}
