import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <h1>Alzikrayat</h1>
      <p className="tagline">Keep your memories. Share them with the people who matter.</p>
      <p>
        Alzikrayat is a simple photo-sharing space: upload your favorite moments, browse
        what others have shared, and leave comments on the stories behind each picture.
      </p>
      <div className="hero-actions">
        <Link to="/gallery" className="btn">Browse the Gallery</Link>
        {user ? (
          <Link to="/add" className="btn btn-outline">Add a Photo</Link>
        ) : (
          <Link to="/login" className="btn btn-outline">Login / Register</Link>
        )}
      </div>
    </section>
  );
}
