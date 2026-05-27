import { useState } from 'react';
import BlogList from '../components/BlogList';
import BlogForm from '../components/BlogForm';
import BlogDetail from '../components/BlogDetail';

function BlogHome() {
  const [currentView, setCurrentView] = useState('list'); // 'list', 'create', 'edit', 'detail'
  const [selectedPostId, setSelectedPostId] = useState(null);

  const handleSelectPost = (postId, action = 'view') => {
    setSelectedPostId(postId);
    if (action === 'edit') {
      setCurrentView('edit');
    } else {
      setCurrentView('detail');
    }
  };

  const handleNewPost = () => {
    setSelectedPostId(null);
    setCurrentView('create');
  };

  const handleSavePost = () => {
    setCurrentView('list');
    setSelectedPostId(null);
  };

  const handleCancel = () => {
    setCurrentView('list');
    setSelectedPostId(null);
  };

  const handleDeletePost = async (postId) => {
    // The delete is handled in BlogDetail/BlogList
    setCurrentView('list');
    setSelectedPostId(null);
  };

  return (
    <div>
      {currentView === 'list' && (
        <BlogList
          onSelectPost={handleSelectPost}
          onNewPost={handleNewPost}
        />
      )}

      {currentView === 'create' && (
        <BlogForm
          onSave={handleSavePost}
          onCancel={handleCancel}
          isEditMode={false}
        />
      )}

      {currentView === 'edit' && selectedPostId && (
        <BlogForm
          postId={selectedPostId}
          onSave={handleSavePost}
          onCancel={handleCancel}
          isEditMode={true}
        />
      )}

      {currentView === 'detail' && selectedPostId && (
        <BlogDetail
          postId={selectedPostId}
          onBack={handleCancel}
          onEdit={handleSelectPost}
          onDelete={handleDeletePost}
        />
      )}
    </div>
  );
}

export default BlogHome;
