import React from "react";
import styles from "./BlogPostPage.module.css";
import blogPosts from "./blogPosts.json";
import LanguageSwitch from "./LanguageSwitch";
import { labels, localizePost } from "./blogLanguage";

const BlogPostPage = ({ slug, language, onLanguageChange }) => {
  const sourcePost = blogPosts.find((item) => item.slug === slug);
  const post = sourcePost && localizePost(sourcePost, language);

  return (
    <main className={styles.page} lang={language}>
      <div className={styles.toolbar}>
        <a href="#/blog">{labels[language].blog}</a>
        <LanguageSwitch language={language} onLanguageChange={onLanguageChange} />
      </div>
      <article>
        <h1>{post ? post.title : labels[language].notFound}</h1>
        {post ? (
          <>
            <time className="meta" dateTime={post.date}>{post.date}</time>
            {post.content.map((block, index) =>
              block.startsWith("## ")
                ? <h2 key={index}>{block.slice(3)}</h2>
                : <p key={index}>{block}</p>
            )}
          </>
        ) : <p>{labels[language].selectPost}</p>}
      </article>
    </main>
  );
};

export default BlogPostPage;
