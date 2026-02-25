

export function Home() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <h1 className="text-3xl font-bold">Welcome to My App</h1>
      <p>This is the home page content.</p>

      {Array.from({ length: 51 }).map((_, i) => (
        <div
          key={i}
          className="bg-muted/50 aspect-video h-12 w-full rounded-lg"
        />
      ))}
    </div>
  )
}
