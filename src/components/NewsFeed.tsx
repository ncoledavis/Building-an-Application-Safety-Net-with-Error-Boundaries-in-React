// ─────────────────────────────────────────────────────────────────────────────
// NewsFeed — A stable widget that keeps working even when WeatherWidget crashes
// ─────────────────────────────────────────────────────────────────────────────

function NewsFeed() {
  const posts = [
    { id: 1, author: 'Alice', text: 'Just shipped a new feature!' },
    { id: 2, author: 'Bob', text: 'React Error Boundaries saved my app today.' },
    { id: 3, author: 'Carol', text: 'Beautiful day for some coding.' },
  ]

  return (
    <div className="widget news-feed">
      <h2>News Feed</h2>
      <ul className="posts-list">
        {posts.map((post) => (
          <li key={post.id} className="post-item">
            <strong>{post.author}</strong>
            <p>{post.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default NewsFeed
