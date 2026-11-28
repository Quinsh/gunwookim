const links = [
  ["Projects", "#projects", "projects"],
  ["Work experience", "#work-experience", "work-experience"],
  ["Education", "#education", "education"],
  ["Blog", "#/blog", "blog"],
];

export default function SiteHeader({ route, onNavigate }) {
  return (
    <header className="site-header">
      <a className="domain" href="#/" onClick={(event) => onNavigate(event, "#/")}>
        gunwookim.com
      </a>
      <nav aria-label="Main navigation">
        {links.map(([label, href, section]) => {
          const isBlog = section === "blog";
          const active = isBlog ? route.page.startsWith("blog") : route.section === section;
          return (
            <a key={href} href={href} onClick={(event) => onNavigate(event, href)}
              aria-current={active ? (isBlog ? "page" : "location") : undefined}>
              {label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
