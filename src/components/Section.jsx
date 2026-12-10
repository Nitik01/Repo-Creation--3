export default function Section({ title, description, children }) {
  return (
    <article className="example-card">
      <h3>{title}</h3>
      <p className="description">{description}</p>
      <div className="example-area">{children}</div>
    </article>
  );
}
