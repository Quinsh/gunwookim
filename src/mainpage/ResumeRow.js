export default function ResumeRow({ period, title, role, detail, children }) {
  return (
    <article className="cv-row">
      <p className="meta">{period}</p>
      <div>
        <h3>{title}</h3>
        <p className="role">{role}{detail && <> · {detail}</>}</p>
        <div className="cv-description">{children}</div>
      </div>
    </article>
  );
}
