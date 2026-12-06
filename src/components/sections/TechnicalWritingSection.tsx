import { mediumArticles } from "@/data/articles";

const mediumProfileUrl = "https://medium.com/@leenajilain604";

export function TechnicalWritingSection() {
  return (
    <section className="writing-section" id="writing" aria-labelledby="writing-title">
      <div className="writing-content">
        <div className="writing-heading">
          <div className="writing-copy" data-reveal>
            <p className="section-kicker">07 / IDEAS ARE BETTER WHEN SHARED</p>
            <h2 id="writing-title">Technical Writing<br /><em>&amp; Knowledge Sharing</em></h2>
            <p>
              Beyond writing code, I enjoy sharing knowledge and exploring ideas through technical writing. I publish articles about software development, technology and other skills, documenting useful insights and concepts along the way.
            </p>
          </div>
          <a className="writing-profile-button" href={mediumProfileUrl} target="_blank" rel="noopener noreferrer" data-reveal>
            View All Articles <span aria-hidden="true">↗</span>
          </a>
        </div>

        {mediumArticles.length > 0 && (
          <div className="writing-articles" aria-label="Articles by Leena Jilain on Medium">
            {mediumArticles.map((article) => (
              <article className="writing-article-card" key={article.url} data-reveal>
                <div className="writing-article-meta">
                  <span>{article.topic}</span>
                  <time dateTime={article.publishedAt}>{article.dateLabel}</time>
                </div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  Read on Medium <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
