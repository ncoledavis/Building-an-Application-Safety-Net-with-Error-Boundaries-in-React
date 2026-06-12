// ─────────────────────────────────────────────────────────────────────────────
// TrendingTopics — Another stable widget unaffected by the weather crash
// ─────────────────────────────────────────────────────────────────────────────

function TrendingTopics() {
  const topics = [
    { id: 1, tag: '#ReactErrorBoundaries', posts: '2.4k' },
    { id: 2, tag: '#TypeScript', posts: '8.1k' },
    { id: 3, tag: '#WebDev', posts: '5.7k' },
    { id: 4, tag: '#Vite', posts: '1.9k' },
  ]

  return (
    <div className="widget trending-topics">
      <h2>Trending Topics</h2>
      <ul className="topics-list">
        {topics.map((topic) => (
          <li key={topic.id} className="topic-item">
            <span className="tag">{topic.tag}</span>
            <span className="post-count">{topic.posts} posts</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TrendingTopics
