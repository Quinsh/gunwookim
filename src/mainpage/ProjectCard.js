export default function ProjectCard({ title, languages, date, description, projectLink, image, imageAlt }) {
  return (
    <article className="project">
      <a className="project-image" href={image} aria-label={`Open full screenshot of ${title}`}>
        <img src={image} alt={imageAlt} decoding="async" />
      </a>
      <div className="project-meta meta">
        <span>{languages}</span>
        <time dateTime={date.replaceAll('/', '-')}>{date}</time>
      </div>
      <h3><a href={projectLink}>{title}</a></h3>
      <p>{description}</p>
      <a className="project-source" href={projectLink} aria-label={`Source code for ${title}`}>Source code</a>
    </article>
  );
}
