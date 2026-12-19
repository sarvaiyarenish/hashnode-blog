import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import MarkdownEditor from "../components/editor/MarkdownEditor";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function PostEditor() {
  const { id } = useParams(); // present when editing, absent when creating
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    api
      .get(`/posts/edit/${id}`)
      .then(({ data }) => {
        setTitle(data.title);
        setContent(data.content);
        setCoverImage(data.coverImage || "");
        setTagsInput(data.tags.map((t) => t.name).join(", "));
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load post"),
      )
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const save = async (status) => {
    setError("");
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required");
      return;
    }
    const payload = {
      title,
      content,
      coverImage,
      status,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    setSaving(true);
    try {
      if (isEdit) await api.put(`/posts/${id}`, payload);
      else await api.post("/posts", payload);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save post");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container wide">
      <h1>{isEdit ? "Edit post" : "New post"}</h1>
      <ErrorMessage message={error} />

      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
        />
      </label>
      <label>
        Cover image URL (optional)
        <input
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          placeholder="https://..."
        />
      </label>
      <label>
        Tags (comma separated, max 5)
        <input
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          placeholder="javascript, react"
        />
      </label>

      <MarkdownEditor value={content} onChange={setContent} />

      <div className="editor-actions">
        <button
          className="btn btn-outline"
          disabled={saving}
          onClick={() => save("draft")}
        >
          Save as draft
        </button>
        <button
          className="btn"
          disabled={saving}
          onClick={() => save("published")}
        >
          {saving ? "Saving..." : "Publish"}
        </button>
      </div>
    </div>
  );
}
