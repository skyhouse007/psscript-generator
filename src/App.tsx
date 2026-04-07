import PSGenerator from './components/PSGenerator'

function App() {
  return (
    <div className="relative min-h-dvh">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(99,102,241,0.25),transparent_55%),radial-gradient(900px_circle_at_80%_30%,rgba(236,72,153,0.22),transparent_55%),radial-gradient(900px_circle_at_50%_90%,rgba(34,211,238,0.12),transparent_55%)]" />
      <div className="relative mx-auto flex min-h-dvh max-w-6xl items-center justify-center px-4 py-12">
        <PSGenerator />
      </div>
    </div>
  )
}

export default App
