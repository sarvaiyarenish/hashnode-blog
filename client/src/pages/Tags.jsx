import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Tags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/tags")
      .then(({ data }) => setTags(data))
      .catch(() => setError("Could not load tags."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container">
      <h1>Topics</h1>
      <ErrorMessage message={error} />
      {!tags.length && !error && (
        <div className="center-message">No tags yet.</div>
      )}
      <div className="tag-row">
        {tags.map((t) => (
          <Link key={t._id} to={`/tag/${t.slug}`} className="tag-pill big">
            #{t.name} <span className="count">{t.count}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
