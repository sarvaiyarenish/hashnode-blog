import { Link } from "react-router-dom";
import TagPill from "./TagPill";

const formatDate = (d) =>
  new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      {post.coverImage && (
        <Link to={`/post/${post.slug}`}>
          <img
            className="post-card-cover"
            src={post.coverImage}
            alt=""
            loading="lazy"
          />
        </Link>
      )}
      <div className="post-card-body">
        <h2>
          <Link to={`/post/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="excerpt">{post.excerpt}</p>
        <div className="meta">
          <Link to={`/profile/${post.author?._id}`}>{post.author?.name}</Link>
          <span> · {formatDate(post.createdAt)}</span>
        </div>
        <div className="tag-row">
          {post.tags?.map((t) => (
            <TagPill key={t._id} tag={t} />
          ))}
        </div>
      </div>
    </article>
  );
}
