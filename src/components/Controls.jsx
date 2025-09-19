import React from 'react'

export function Controls({ status, onStart, onStop, onResume, onClear }) {
  const getPrimaryButton = () => {
    switch (status) {
      case 'running':
        return { label: 'Stop', action: onStop }
      case 'paused':
        return { label: 'Resume', action: onResume }
      default:
        return { label: 'Start', action: onStart }
    }
  }

  const primary = getPrimaryButton()

  return (
    <div style={{ display: 'flex', gap: '12px', marginTop: '16px', justifyContent: 'center' }}>
      <button 
        onClick={primary.action}
        style={{
          padding: '8px 16px',
          fontSize: '16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {primary.label}
      </button>
      <button 
        onClick={onClear} 
        disabled={status === 'running'}
        style={{
          padding: '8px 16px',
          fontSize: '16px',
          backgroundColor: status === 'running' ? '#ccc' : '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: status === 'running' ? 'not-allowed' : 'pointer'
        }}
      >
        Clear
      </button>
    </div>
  )
}



