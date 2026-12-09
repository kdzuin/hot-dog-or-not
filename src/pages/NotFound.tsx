import { Link } from 'react-router'

export function NotFound() {
  return (
    <p>
      Page not found.{' '}
      <Link to="/" className="text-accent underline">
        Go home
      </Link>
    </p>
  )
}
