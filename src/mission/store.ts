import { create } from "zustand"

export type Stage =
  "landing" | "carousel" | "welcome" | "tutorial" | "briefing" | "game" | "complete" | "recap" | "finish"
type Mission = {
  damage: number
  blockSerial: number
  impact: (blocked: boolean) => void
  resetCore: () => void
  stage: Stage
  world: number
  step: number
  completed: number[]
  go: (stage: Stage) => void
  select: (world: number, stage?: Stage) => void
  setStep: (n: number) => void
  complete: () => void
}
export const useMission = create<Mission>((set) => ({
  damage: 0,
  blockSerial: 0,
  impact: (blocked) =>
    set((s) => (blocked ? { blockSerial: s.blockSerial + 1 } : { damage: Math.min(5, s.damage + 1) })),
  resetCore: () => set({ damage: 0, blockSerial: 0 }),
  stage: "landing",
  world: 0,
  step: 0,
  completed: [],
  go: (stage) => set({ stage, damage: 0, blockSerial: 0 }),
  select: (world, stage = "welcome") => set({ world: (world + 3) % 3, stage }),
  setStep: (step) => set({ step: Math.max(0, Math.min(3, step)) }),
  complete: () =>
    set((s) => ({ stage: "complete", completed: [...new Set([...s.completed, s.world])] })),
}))
