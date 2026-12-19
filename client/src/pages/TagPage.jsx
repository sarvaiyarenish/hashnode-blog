import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import PostList from "../components/post/PostList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function TagPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get(`/tags/${slug}/posts`)
      .then(({ data }) => setData(data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "Tag not found."
            : "Could not load posts.",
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
    <div className="container">
      <h1>#{data.tag.name}</h1>
      <PostList
        posts={data.posts}
        emptyText="No published posts under this tag."
      />
    </div>
  );
}
