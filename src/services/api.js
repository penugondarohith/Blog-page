// Mock REST API Service using localStorage
const API_KEY = 'blog_posts';

// Initialize with sample data if localStorage is empty
const initializeData = () => {
  const existingData = localStorage.getItem(API_KEY);
  if (!existingData) {
    const samplePosts = [
      {
        id: 1,
        title: 'Welcome to My Blog',
        content: 'This is my first blog post. Welcome to the world of blogging!',
        author: 'Admin',
        date: new Date('2024-01-15').toISOString(),
        category: 'General'
      },
      {
        id: 2,
        title: 'Getting Started with REST APIs',
        content: 'Learn how to build and consume REST APIs in web applications. REST (Representational State Transfer) is an architectural style for designing networked applications.',
        author: 'Admin',
        date: new Date('2024-01-20').toISOString(),
        category: 'Technology'
      },
      {
        id: 3,
        title: 'React Best Practices',
        content: 'Explore the best practices for writing clean and efficient React code. From component composition to state management, we cover it all.',
        author: 'Admin',
        date: new Date('2024-02-01').toISOString(),
        category: 'Development'
      }
    ];
    localStorage.setItem(API_KEY, JSON.stringify(samplePosts));
  }
};

// Initialize on module load
initializeData();

// Mock API endpoints
const api = {
  // GET all posts
  getAllPosts: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const posts = JSON.parse(localStorage.getItem(API_KEY) || '[]');
        resolve(posts.sort((a, b) => new Date(b.date) - new Date(a.date)));
      }, 300); // Simulate network delay
    });
  },

  // GET single post by id
  getPostById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const posts = JSON.parse(localStorage.getItem(API_KEY) || '[]');
        const post = posts.find(p => p.id === parseInt(id));
        if (post) {
          resolve(post);
        } else {
          reject(new Error('Post not found'));
        }
      }, 300);
    });
  },

  // POST create new post
  createPost: async (postData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const posts = JSON.parse(localStorage.getItem(API_KEY) || '[]');
        const newPost = {
          id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
          ...postData,
          date: new Date().toISOString()
        };
        posts.push(newPost);
        localStorage.setItem(API_KEY, JSON.stringify(posts));
        resolve(newPost);
      }, 300);
    });
  },

  // PUT update post
  updatePost: async (id, postData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const posts = JSON.parse(localStorage.getItem(API_KEY) || '[]');
        const postIndex = posts.findIndex(p => p.id === parseInt(id));
        if (postIndex !== -1) {
          posts[postIndex] = {
            ...posts[postIndex],
            ...postData,
            id: parseInt(id) // Keep the same id
          };
          localStorage.setItem(API_KEY, JSON.stringify(posts));
          resolve(posts[postIndex]);
        } else {
          reject(new Error('Post not found'));
        }
      }, 300);
    });
  },

  // DELETE post
  deletePost: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const posts = JSON.parse(localStorage.getItem(API_KEY) || '[]');
        const filteredPosts = posts.filter(p => p.id !== parseInt(id));
        if (filteredPosts.length < posts.length) {
          localStorage.setItem(API_KEY, JSON.stringify(filteredPosts));
          resolve({ message: 'Post deleted successfully' });
        } else {
          reject(new Error('Post not found'));
        }
      }, 300);
    });
  }
};

export default api;
