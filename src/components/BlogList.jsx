import { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/blog.css';

function BlogList({ onSelectPost, onNewPost }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await api.getAllPosts();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError('Failed to load posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.deletePost(id);
        setPosts(posts.filter(post => post.id !== id));
      } catch (err) {
        setError('Failed to delete post');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <div className="blog-list-container">
      <div className="blog-header">
        <h1>Blog Posts</h1>
        <button className="btn btn-primary" onClick={onNewPost}>
          + New Post
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {posts.length === 0 ? (
        <div className="empty-state">
          <p>No posts yet. Start by creating your first post!</p>
          <button className="btn btn-primary" onClick={onNewPost}>
            Create First Post
          </button>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map(post => (
            <div
              key={post.id}
              className="post-card"
              onClick={() => onSelectPost(post.id)}
            >
              <div className="post-card-header">
                <h2>{post.title}</h2>
                <span className="category-badge">{post.category}</span>
              </div>
              <p className="post-excerpt">
                {post.content.substring(0, 100)}...
              </p>
              <div className="post-footer">
                <div className="post-meta">
                  <span className="author">By {post.author}</span>
                  <span className="date">
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="post-actions">
                  <button
                    className="btn btn-small btn-edit"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPost(post.id, 'edit');
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={(e) => handleDelete(post.id, e)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlogList;
