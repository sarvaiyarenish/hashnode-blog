import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import MarkdownPreview from "../components/editor/MarkdownPreview";
import TagPill from "../components/post/TagPill";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get(`/posts/${slug}`)
      .then(({ data }) => setPost(data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "Post not found."
            : "Could not load this post.",
        ),
      )
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="container">
        <ErrorMessage message={error} />
      </div>
    );

  return (
    <article className="container post-page">
      {post.coverImage && (
        <img className="post-cover" src={post.coverImage} alt="" />
      )}
      <h1>{post.title}</h1>
      <div className="meta">
        <Link to={`/profile/${post.author._id}`}>{post.author.name}</Link>
        <span> · {new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      <div className="tag-row">
        {post.tags.map((t) => (
          <TagPill key={t._id} tag={t} />
        ))}
      </div>
      <MarkdownPreview content={post.content} />
    </article>
  );
}
