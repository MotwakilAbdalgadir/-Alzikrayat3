import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CommentForm from '../components/CommentForm.jsx';
import { apiFetch } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function PhotoDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    Promise.all([apiFetch(`/api/photos/${id}`), apiFetch(`/api/photos/${id}/comments`)])
      .then(([p, c]) => {
        if (cancelled) return;
        setPhoto(p);
        setComments(c);
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Add comment; update local state so the UI changes without reloading
  const addComment = async (text) => {
    const created = await apiFetch(`/api/photos/${id}/comments`, {
      method: 'POST',
      body: { comment: text },
      userId: user._id,
    });
    setComments((prev) => [...prev, created]);
  };

  const deletePhoto = async () => {
    if (!window.confirm('Delete this photo? This cannot be undone.')) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/photos/${id}`, { method: 'DELETE', userId: user._id });
      navigate('/gallery');
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  if (loading) return <p className="state-msg">Loading photo...</p>;
  if (error && !photo) return <p className="error-msg">{error}</p>;
  if (!photo) return null;

  const owner = photo.userId;
  const isOwner = user && owner && owner._id === user._id;

  return (
    <section className="detail">
      <Link to="/gallery" className="back-link">← Back to gallery</Link>

      <img className="detail-img" src={`/uploads/${photo.fileName}`} alt={photo.title} />

      <div className="detail-head">
        <h1>{photo.title}</h1>
        {isOwner && (
          <button className="btn btn-danger" onClick={deletePhoto} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete photo'}
          </button>
        )}
      </div>
      <p className="meta">
        by {owner ? `${owner.firstName} ${owner.lastName}` : 'Unknown'} ·{' '}
        {new Date(photo.dateTime).toLocaleString()}
      </p>
      {photo.description && <p className="desc">{photo.description}</p>}
      {error && <p className="error-msg">{error}</p>}

      <h2>Comments ({comments.length})</h2>
      {comments.length === 0 && <p className="state-msg">No comments yet.</p>}
      <ul className="comments">
        {comments.map((c) => (
          <li key={c._id}>
            <p className="meta">
              <strong>
                {c.userId ? `${c.userId.firstName} ${c.userId.lastName}` : 'Unknown'}
              </strong>{' '}
              · {new Date(c.dateTime).toLocaleString()}
            </p>
            <p>{c.comment}</p>
          </li>
        ))}
      </ul>

      {user ? (
        <CommentForm onSubmit={addComment} />
      ) : (
        <p className="state-msg">
          <Link to="/login">Please login</Link> to add a comment.
        </p>
      )}
    </section>
  );
}
