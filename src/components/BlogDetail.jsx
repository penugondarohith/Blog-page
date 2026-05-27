import { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/blog.css';

function BlogDetail({ postId, onBack, onEdit, onDelete }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPost();
  }, [postId]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const data = await api.getPostById(postId);
      setPost(data);
      setError(null);
    } catch (err) {
      setError('Failed to load post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      onDelete(postId);
    }
  };

  if (loading) {
    return <div className="loading">Loading post...</div>;
  }

  if (error) {
    return (
      <div className="blog-detail-container">
        <div className="error-message">{error}</div>
        <button className="btn btn-secondary" onClick={onBack}>
          Back to Posts
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="blog-detail-container">
        <p>Post not found</p>
        <button className="btn btn-secondary" onClick={onBack}>
          Back to Posts
        </button>
      </div>
    );
  }

  return (
    <div className="blog-detail-container">
      <button className="btn btn-back" onClick={onBack}>
        ← Back to Posts
      </button>

      <article className="blog-post">
        <div className="post-header">
          <h1>{post.title}</h1>
          <div className="post-meta-detail">
            <span className="author">By {post.author}</span>
            <span className="date">
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
            <span className="category-badge">{post.category}</span>
          </div>
        </div>

        <div className="post-content">
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="post-actions-detail">
          <button className="btn btn-primary" onClick={() => onEdit(post.id)}>
            Edit Post
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete Post
          </button>
        </div>
      </article>
    </div>
  );
}

export default BlogDetail;
