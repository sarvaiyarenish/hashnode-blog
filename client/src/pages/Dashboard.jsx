import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/posts/mine")
      .then(({ data }) => setPosts(data))
      .catch(() => setError("Could not load your posts"))
      .finally(() => setLoading(false));
  }, []);

  const toggleStatus = async (post) => {
    const status = post.status === "published" ? "draft" : "published";
    try {
      await api.put(`/posts/${post._id}`, { status });
      setPosts((prev) =>
        prev.map((p) => (p._id === post._id ? { ...p, status } : p)),
      );
    } catch (err) {
      setError(err.response?.data?.message || "Could not update post");
    }
  };

  const handleDelete = async (post) => {
    if (!window.confirm(`Delete "${post.title}"? This cannot be undone.`))
      return;
    try {
      await api.delete(`/posts/${post._id}`);
      setPosts((prev) => prev.filter((p) => p._id !== post._id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete post");
    }
  };

  if (loading) return <LoadingSpinner />;

  const shown =
    filter === "all" ? posts : posts.filter((p) => p.status === filter);

  return (
    <div className="container">
      <div className="page-head">
        <h1>My posts</h1>
        <Link to="/editor/new" className="btn">
          New post
        </Link>
      </div>

      <div className="tabs">
        {["all", "draft", "published"].map((f) => (
          <button
            key={f}
            className={`tab ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ErrorMessage message={error} />
      {!shown.length && <div className="center-message">Nothing here yet.</div>}

      {shown.map((post) => (
        <div className="dash-row" key={post._id}>
          <div>
            <strong>{post.title}</strong>
            <div className="meta">
              <span className={`badge ${post.status}`}>{post.status}</span>
              <span>
                {" "}
                · updated {new Date(post.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
          <div className="row-actions">
            {post.status === "published" && (
              <Link to={`/post/${post.slug}`}>View</Link>
            )}
            <Link to={`/editor/${post._id}`}>Edit</Link>
            <button className="link-btn" onClick={() => toggleStatus(post)}>
              {post.status === "published" ? "Unpublish" : "Publish"}
            </button>
            <button
              className="link-btn danger"
              onClick={() => handleDelete(post)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
