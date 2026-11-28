export default function ResumeRow({ period, title, role, detail, logo, children }) {
  return (
    <article className="cv-row">
      <p className="meta">{period}</p>
      <div>
        <div className="cv-heading">
          <img src={`${process.env.PUBLIC_URL}/images/companies/${logo}`} alt="" width="36" height="36" />
          <h3>{title}</h3>
        </div>
        <p className="role">{role}{detail && <> · {detail}</>}</p>
        <div className="cv-description">{children}</div>
      </div>
    </article>
  );
}
