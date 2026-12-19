import { useEffect, useState } from "react";
import api from "../api/axios";
import PostList from "../components/post/PostList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState(""); // what the user is typing
  const [query, setQuery] = useState(""); // what was actually submitted
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get("/posts", { params: query ? { search: query } : {} })
      .then(({ data }) => setPosts(data))
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load posts"),
      )
      .finally(() => setLoading(false));
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(search.trim());
  };

  return (
    <div className="container">
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search posts by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn" type="submit">
          Search
        </button>
      </form>

      <ErrorMessage message={error} />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <PostList
          posts={posts}
          emptyText={
            query ? `No posts match "${query}".` : "No posts published yet."
          }
        />
      )}
    </div>
  );
}
