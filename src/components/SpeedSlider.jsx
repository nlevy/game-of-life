import React from 'react'

export function SpeedSlider({ value, min = 20, max = 1000, step = 10, onChange }) {
  // value is the tick in ms; lower is faster
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          writingMode: 'bt-lr',
          WebkitAppearance: 'slider-vertical',
          height: 200,
        }}
      />
      <div style={{ fontSize: 12, color: '#666' }}>{value} ms</div>
    </div>
  )
}



