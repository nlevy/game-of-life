import { useCallback, useEffect, useRef, useState } from "react";
import { ROWS, COLS, TICK_MS } from "../constants";

const size = ROWS * COLS;

export function useGameOfLife() {
  const [board, setBoard] = useState(() => new Uint8Array(size));
  const boardRef = useRef(new Uint8Array(size));
  const [status, setStatus] = useState("idle"); // 'idle' | 'running' | 'paused'
  const [generation, setGeneration] = useState(0);
  const [population, setPopulation] = useState(0);
  const [extinctAtGeneration, setExtinctAtGeneration] = useState(null);
  const [staleAtGeneration, setStaleAtGeneration] = useState(null);
  const [tickMs, setTickMs] = useState(TICK_MS);
  const timerRef = useRef(null);
  const didStrictEffectReplayRef = useRef(false);

  const index = (r, c) => r * COLS + c;

  const toggleCell = useCallback(
    (r, c) => {
      if (status === "running") return;
      setBoard((prev) => {
        const next = prev.slice();
        const i = index(r, c);
        const wasAlive = prev[i] === 1;
        next[i] = wasAlive ? 0 : 1;
        // derive population from next board to avoid double-counts in dev/StrictMode
        let newPopulation = 0;
        for (let idx = 0; idx < next.length; idx++) newPopulation += next[idx];
        setPopulation(newPopulation);
        if (extinctAtGeneration !== null && newPopulation > 0)
          setExtinctAtGeneration(null);
        if (staleAtGeneration !== null) setStaleAtGeneration(null);
        boardRef.current = next;
        return next;
      });
    },
    [status, extinctAtGeneration, staleAtGeneration]
  );

  const step = useCallback((prev) => {
    const next = new Uint8Array(size);
    let nextPopulation = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = index(r, c);
        let live = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr,
              nc = c + dc;
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
              live += prev[index(nr, nc)];
            }
          }
        }
        const cell = prev[i];
        const aliveNext =
          (cell && (live === 2 || live === 3)) || (!cell && live === 3) ? 1 : 0;
        next[i] = aliveNext;
        nextPopulation += aliveNext;
      }
    }
    return { next, nextPopulation };
  }, []);

  const start = useCallback(() => {
    if (status !== "idle") return;
    setExtinctAtGeneration(null);
    setStaleAtGeneration(null);
    setStatus("running");
  }, [status]);

  const stop = useCallback(() => {
    if (status !== "running") return;
    setStatus("paused");
  }, [status]);

  const resume = useCallback(() => {
    if (status !== "paused") return;
    setExtinctAtGeneration(null);
    setStaleAtGeneration(null);
    setStatus("running");
  }, [status]);

  const clear = useCallback(() => {
    setStatus("idle");
    setBoard(new Uint8Array(size));
    setGeneration(0);
    setPopulation(0);
    setExtinctAtGeneration(null);
    setStaleAtGeneration(null);
  }, []);

  useEffect(() => {
    boardRef.current = board;
  }, [board]);

  useEffect(() => {
    // Prevent duplicate timers caused by React StrictMode effect replay in development
    if (!didStrictEffectReplayRef.current) {
      didStrictEffectReplayRef.current = true;
      return;
    }
    if (status !== "running") {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    if (timerRef.current) {
      return;
    }
    timerRef.current = setInterval(() => {
      const prevBoard = boardRef.current;
      const { next, nextPopulation } = step(prevBoard);
      if (nextPopulation === 0) {
        setBoard(next);
        boardRef.current = next;
        setPopulation(0);
        setStatus("paused");
        setExtinctAtGeneration((prev) => prev ?? generation + 1);
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        return;
      }
      // detect staleness BEFORE updating refs/state
      let isStale = true;
      for (let i = 0; i < prevBoard.length; i++) {
        if (prevBoard[i] !== next[i]) {
          isStale = false;
          break;
        }
      }
      if (isStale) {
        setPopulation(nextPopulation);
        setStatus("paused");
        setStaleAtGeneration((prev) => prev ?? generation + 1);
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        return;
      }
      setBoard(next);
      boardRef.current = next;
      setPopulation(nextPopulation);
      setGeneration((g) => g + 1);
    }, tickMs);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [status, step, tickMs, generation]);

  return {
    board,
    generation,
    population,
    status,
    extinctAtGeneration,
    staleAtGeneration,
    tickMs,
    toggleCell,
    start,
    stop,
    resume,
    clear,
    setTickMs,
  };
}
