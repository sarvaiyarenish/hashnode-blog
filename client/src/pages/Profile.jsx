import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import useAuth from "../hooks/useAuth";
import PostList from "../components/post/PostList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function Profile() {
  const { id } = useParams();
  const { user: me } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get(`/users/${id}`)
      .then(({ data }) => setData(data))
      .catch((err) =>
        setError(
          err.response?.status === 404
            ? "User not found."
            : "Could not load profile.",
        ),
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <div className="container">
        <ErrorMessage message={error} />
      </div>
    );

  const { user, posts } = data;
  return (
    <div className="container">
      <div className="profile-head">
        {user.avatarUrl ? (
          <img className="avatar" src={user.avatarUrl} alt="" />
        ) : (
          <div className="avatar placeholder">{user.name[0].toUpperCase()}</div>
        )}
        <div>
          <h1>{user.name}</h1>
          {user.bio && <p>{user.bio}</p>}
          <div className="meta">
            Joined {new Date(user.createdAt).toLocaleDateString()}
          </div>
          {me?._id === user._id && <Link to="/settings">Edit profile</Link>}
        </div>
      </div>
      <h2>Posts</h2>
      <PostList posts={posts} emptyText="No published posts yet." />
    </div>
  );
}
