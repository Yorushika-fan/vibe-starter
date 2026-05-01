import { Link } from 'react-router'

export default function About() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">About</h1>
      <p className="text-muted-foreground">This is a demo route.</p>
      <Link to="/" className="text-primary underline hover:text-primary/80">
        Back to Home
      </Link>
    </div>
  )
}
