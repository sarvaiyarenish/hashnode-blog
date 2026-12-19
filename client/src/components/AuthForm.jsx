import ErrorMessage from "./ErrorMessage";

export default function AuthForm({
  title,
  onSubmit,
  submitLabel,
  loading,
  error,
  children,
  footer,
}) {
  return (
    <div className="auth-card">
      <h1>{title}</h1>
      <ErrorMessage message={error} />
      <form onSubmit={onSubmit}>
        {children}
        <button className="btn btn-block" type="submit" disabled={loading}>
          {loading ? "Please wait..." : submitLabel}
        </button>
      </form>
      <p className="auth-footer">{footer}</p>
    </div>
  );
}
