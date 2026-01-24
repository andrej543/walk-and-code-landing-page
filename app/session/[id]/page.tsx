export default async function SessionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Session Active</h1>
        <p className="text-muted-foreground font-mono">ID: {id}</p>
        <p className="text-muted-foreground">This is a placeholder for the session interface.</p>
      </div>
    </div>
  )
}
