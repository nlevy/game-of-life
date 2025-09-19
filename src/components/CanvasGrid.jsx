import React, { useCallback, useEffect, useRef } from 'react'
import { ROWS, COLS, CELL_SIZE, GRID_COLOR, DEAD_COLOR, ALIVE_COLOR } from '../constants'

export const CanvasGrid = React.memo(function CanvasGrid({ board, running, onToggle }) {
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)

  const drawGrid = useCallback((ctx) => {
    const canvas = canvasRef.current
    if (!canvas) return

    ctx.fillStyle = DEAD_COLOR
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = GRID_COLOR
    ctx.lineWidth = 1

    for (let i = 0; i <= COLS; i++) {
      const x = i * CELL_SIZE
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }

    for (let i = 0; i <= ROWS; i++) {
      const y = i * CELL_SIZE
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }

    ctx.fillStyle = ALIVE_COLOR
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c
        if (board[i] === 1) {
          ctx.fillRect(c * CELL_SIZE + 1, r * CELL_SIZE + 1, CELL_SIZE - 1, CELL_SIZE - 1)
        }
      }
    }
  }, [board])

  const handleCellClick = useCallback((e) => {
    if (running) return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const c = Math.floor(x / CELL_SIZE)
    const r = Math.floor(y / CELL_SIZE)
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
      onToggle(r, c)
    }
  }, [running, onToggle])

  const handleMouseDown = useCallback((e) => {
    if (running) return
    isDrawingRef.current = true
    handleCellClick(e)
  }, [running, handleCellClick])

  const handleMouseMove = useCallback((e) => {
    if (!isDrawingRef.current || running) return
    handleCellClick(e)
  }, [running, handleCellClick])

  const handleMouseUp = useCallback(() => {
    isDrawingRef.current = false
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    drawGrid(ctx)
  }, [drawGrid])

  return (
    <canvas
      ref={canvasRef}
      width={COLS * CELL_SIZE}
      height={ROWS * CELL_SIZE}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        border: '1px solid #ccc',
        cursor: running ? 'default' : 'crosshair',
        userSelect: 'none'
      }}
    />
  )
})


