import PostCard from "./PostCard";

export default function PostList({ posts, emptyText = "No posts yet." }) {
  if (!posts.length) return <div className="center-message">{emptyText}</div>;
  return (
    <div className="post-list">
      {posts.map((p) => (
        <PostCard key={p._id} post={p} />
      ))}
    </div>
  );
}
