const profiles = [
  ["GitHub", "https://github.com/Quinsh"],
  ["LinkedIn", "https://www.linkedin.com/in/gunwook/"],
  ["LeetCode", "https://leetcode.com/u/movement78/"],
  ["Baekjoon OJ", "https://solved.ac/en/profile/senadiel"],
];

export default function Title() {
  return (
    <section className="profile" aria-labelledby="name">
      <h1 id="name">Gun Woo <em>(Kai)</em> Kim</h1>
      <p className="pronunciation">/kʌ.nu kim/</p>
      <div className="profile-columns">
        <div className="intro">
          <p>I study operations research at Columbia University and build software for financial strategies.</p>
          <p>I’m currently developing Argus AI, an AI hedge fund based on macro modeling.</p>
        </div>
        <dl className="contact">
          <div><dt>Email</dt><dd><a href="mailto:kai.kim@columbia.edu">kai.kim@columbia.edu</a></dd></div>
          <div><dt>Elsewhere</dt><dd className="profile-links">
            {profiles.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </dd></div>
        </dl>
      </div>
    </section>
  );
}
