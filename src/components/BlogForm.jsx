import { useState, useEffect } from 'react';
import api from '../services/api';
import '../styles/blog.css';

function BlogForm({ postId, onSave, onCancel, isEditMode }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: 'General'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditMode && postId) {
      loadPost();
    }
  }, [postId, isEditMode]);

  const loadPost = async () => {
    try {
      setLoading(true);
      const post = await api.getPostById(postId);
      setFormData({
        title: post.title,
        content: post.content,
        author: post.author,
        category: post.category
      });
      setError(null);
    } catch (err) {
      setError('Failed to load post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }
    if (!formData.content.trim()) {
      setError('Content is required');
      return;
    }
    if (!formData.author.trim()) {
      setError('Author name is required');
      return;
    }

    try {
      setLoading(true);
      if (isEditMode && postId) {
        await api.updatePost(postId, formData);
      } else {
        await api.createPost(formData);
      }
      setError(null);
      onSave();
    } catch (err) {
      setError('Failed to save post: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="blog-form-container">
      <div className="form-header">
        <h1>{isEditMode ? 'Edit Post' : 'Create New Post'}</h1>
        <button className="btn-close" onClick={onCancel}>✕</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="blog-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
            disabled={loading}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Your name"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              disabled={loading}
            >
              <option>General</option>
              <option>Technology</option>
              <option>Development</option>
              <option>Design</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="content">Content *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your post content here..."
            rows="10"
            disabled={loading}
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : isEditMode ? 'Update Post' : 'Publish Post'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default BlogForm;
