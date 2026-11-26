import { Link } from 'react-router-dom';

// Reusable card; "layout" prop switches between grid and list styles
export default function PhotoCard({ photo, layout = 'grid' }) {
  const owner = photo.userId;
  const date = new Date(photo.dateTime).toLocaleDateString();

  return (
    <article className={`photo-card ${layout}`}>
      <Link to={`/photos/${photo._id}`} className="photo-thumb">
        <img src={`/uploads/${photo.fileName}`} alt={photo.title} loading="lazy" />
      </Link>
      <div className="photo-info">
        <h3>
          <Link to={`/photos/${photo._id}`}>{photo.title}</Link>
        </h3>
        {owner && (
          <p className="meta">
            by {owner.firstName} {owner.lastName} · {date}
          </p>
        )}
        {layout === 'list' && photo.description && <p className="desc">{photo.description}</p>}
      </div>
    </article>
  );
}
