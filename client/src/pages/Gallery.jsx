import { useEffect, useState } from 'react';
import PhotoCard from '../components/PhotoCard.jsx';
import { apiFetch } from '../api.js';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [layout, setLayout] = useState('grid'); // 'grid' | 'list'

  useEffect(() => {
    let cancelled = false;
    apiFetch('/api/photos')
      .then((data) => !cancelled && setPhotos(data))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <div className="page-header">
        <h1>Gallery</h1>
        <div className="toggle" role="group" aria-label="Display style">
          <button className={layout === 'grid' ? 'active' : ''} onClick={() => setLayout('grid')}>
            Grid
          </button>
          <button className={layout === 'list' ? 'active' : ''} onClick={() => setLayout('list')}>
            List
          </button>
        </div>
      </div>

      {loading && <p className="state-msg">Loading photos...</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && !error && photos.length === 0 && (
        <p className="state-msg">No photos yet. Be the first to add one!</p>
      )}

      <div className={`gallery ${layout}`}>
        {photos.map((p) => (
          <PhotoCard key={p._id} photo={p} layout={layout} />
        ))}
      </div>
    </section>
  );
}
