import React from 'react'
import { useGameOfLife } from './hooks/useGameOfLife'
import { CanvasGrid } from './components/CanvasGrid'
import { Controls } from './components/Controls'
import { SpeedSlider } from './components/SpeedSlider'
import './App.css'

export default function App() {
  const { board, generation, population, status, extinctAtGeneration, tickMs, toggleCell, start, stop, resume, clear, setTickMs, staleAtGeneration } = useGameOfLife()
console.log("staleAtGeneration", staleAtGeneration);
console.log("status", status);
console.log("extinctAtGeneration", extinctAtGeneration);
  return (
    <div className="app">
      <h1>Game of Life</h1>
      {status === 'idle' ? (
        <div className="info">
          <div>Generation: {generation}</div>
          <div>Population: {population}</div>
          <div>Status: {status}</div>
        </div>
      ) : extinctAtGeneration === null && staleAtGeneration === null ? (
        <div className="info">
          <div>Generation: {generation}</div>
          <div>Population: {population}</div>
          <div>Status: {status}</div>
        </div>
      ) : extinctAtGeneration !== null ? (
        <div className="info">
          <div>Population extinct after {extinctAtGeneration} generations</div>
        </div>
      ) : staleAtGeneration !== null && staleAtGeneration > 0 ? (
        <div className="info">
          <div>Population stale after {staleAtGeneration} generations</div>
        </div>
      ):<></>} 
      <div className="grid-container">
        <div className="grid-row">
          <CanvasGrid 
            board={board} 
            running={status === 'running'} 
            onToggle={toggleCell} 
          />
          <SpeedSlider value={tickMs} onChange={setTickMs} />
        </div>
      </div>
      <Controls
        status={status}
        onStart={start}
        onStop={stop}
        onResume={resume}
        onClear={clear}
      />
      <div className="instructions">
        <p>Click and drag to toggle cells (when not running)</p>
        <p>Start: Begin simulation | Stop: Pause simulation | Resume: Continue from pause | Clear: Reset grid</p>
      </div>
    </div>
  )
}
