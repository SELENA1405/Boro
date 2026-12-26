import { Link } from '../components/Link';

export default function NotFound() {
  return (
    <main className="container page">
      <h1 className="h1">Page not found</h1>
      <p className="lead">That page or item doesn’t exist.</p>
      <Link to="/browse" className="btn btn-primary self-start">
        Browse items
      </Link>
    </main>
  );
}
