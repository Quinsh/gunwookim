import React from "react";
import styles from "./BlogPage.module.css";
import blogPosts from "./blogPosts.json";
import LanguageSwitch from "./LanguageSwitch";
import { labels, localizePost } from "./blogLanguage";

const BlogPage = ({ language, onLanguageChange }) => {
  return (
    <main className={styles.page} lang={language}>
      <section className={styles.inner}>
        <div className={styles.heading}>
          <h1>{labels[language].blog}</h1>
          <LanguageSwitch language={language} onLanguageChange={onLanguageChange} />
        </div>
        <ul className={styles.entryList}>
          {blogPosts.map(entry => localizePost(entry, language)).sort((a, b) => new Date(b.date) - new Date(a.date)).map((entry) => (
            <li key={entry.slug} className={styles.entryItem}>
              <a href={`#/blog/${entry.slug}`} className={styles.entryLink}>
                <span className={styles.entryTitle}>{entry.title}</span>
                <time className="meta" dateTime={entry.date}>{entry.date}</time>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default BlogPage;
