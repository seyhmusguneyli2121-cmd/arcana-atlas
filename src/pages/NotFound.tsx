import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="font-display text-6xl text-gold-soft">404</h1>
      <p className="text-cream/70 mt-2">Page not found.</p>
      <Link to="/" className="inline-block mt-4 px-4 py-2 rounded border border-gold/30 text-cream/80 hover:bg-violet/20">Home</Link>
    </div>
  );
}