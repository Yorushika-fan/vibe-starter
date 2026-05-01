import { useCounterStore } from '@/stores/counter'

export default function Home() {
  const { count, increment, decrement, reset } = useCounterStore()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-4xl font-bold">Vibe Starter</h1>
      <p className="text-muted-foreground">React + Vite + Tailwind + Zustand + React Router</p>

      <div className="flex items-center gap-4">
        <button
          onClick={decrement}
          className="rounded-lg bg-secondary px-4 py-2 text-secondary-foreground hover:bg-secondary/80"
        >
          -
        </button>
        <span className="min-w-[3rem] text-center text-2xl font-semibold">{count}</span>
        <button
          onClick={increment}
          className="rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/80"
        >
          +
        </button>
      </div>

      <button onClick={reset} className="text-sm text-muted-foreground underline hover:text-foreground">
        Reset
      </button>
    </div>
  )
}
