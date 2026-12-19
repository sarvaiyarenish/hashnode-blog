import MarkdownPreview from "./MarkdownPreview";

// Writing area on the left, live rendered preview on the right
export default function MarkdownEditor({ value, onChange }) {
  return (
    <div className="editor-split">
      <div className="editor-pane">
        <div className="pane-title">Markdown</div>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your post in Markdown..."
        />
      </div>
      <div className="editor-pane">
        <div className="pane-title">Preview</div>
        <div className="preview-box">
          {value.trim() ? (
            <MarkdownPreview content={value} />
          ) : (
            <p className="muted">Nothing to preview yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
