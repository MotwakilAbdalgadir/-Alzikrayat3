import { useState } from 'react';

// Controlled form; calls onSubmit(text) and shows pending/error state
export default function CommentForm({ onSubmit }) {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      await onSubmit(text.trim());
      setText('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
        maxLength={1000}
        rows={3}
        required
      />
      {error && <p className="error-msg">{error}</p>}
      <button className="btn" type="submit" disabled={submitting || !text.trim()}>
        {submitting ? 'Posting...' : 'Post comment'}
      </button>
    </form>
  );
}
