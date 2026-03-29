import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, getDocs, orderBy, query } from 'firebase/firestore';

function Post() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    category: 'waste',
    content: '',
    author: ''
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  // Sort posts by content length for better masonry layout
  const sortedPosts = [...posts].sort((a, b) => {
    const lengthA = (a.title?.length || 0) + (a.content?.length || 0);
    const lengthB = (b.title?.length || 0) + (b.content?.length || 0);
    return lengthA - lengthB; // Short posts first
  });

  const fetchPosts = async () => {
    try {
      const postsQuery = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(postsQuery);
      const postsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.title && formData.content && formData.author) {
      try {
        await addDoc(collection(db, 'posts'), {
          ...formData,
          timestamp: new Date(),
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        });
        setFormData({ title: '', category: 'waste', content: '', author: '' });
        setShowForm(false);
        fetchPosts();
      } catch (error) {
        console.error('Error adding post:', error);
        alert('Failed to publish post. Please try again.');
      }
    }
  };

  return (
    <div className="post-page">
      <div className="page-header">
        <h1><i className="fas fa-bullhorn"></i> Share Your Awareness</h1>
        <p>Contribute your environmental stories, observations, and initiatives to inspire others</p>
      </div>

      <div className="post-actions">
        <button className="create-post-btn" onClick={() => setShowForm(!showForm)}>
          <i className="fas fa-plus-circle"></i> {showForm ? 'Cancel' : 'Create New Post'}
        </button>
      </div>

      {showForm && (
        <div className="post-form-container">
          <form className="post-form" onSubmit={handleSubmit}>
            <h3><i className="fas fa-pen"></i> Create Your Post</h3>
            
            <div className="form-group">
              <label htmlFor="author">Your Name</label>
              <input
                type="text"
                id="author"
                placeholder="Enter your name"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="title">Post Title</label>
              <input
                type="text"
                id="title"
                placeholder="Give your post a compelling title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="waste">Waste Management</option>
                <option value="biodiversity">Biodiversity</option>
                <option value="health">Health & Learning</option>
                <option value="orgs">Organizations & Movements</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="content">Your Story</label>
              <textarea
                id="content"
                rows="8"
                placeholder="Share your environmental awareness story, observation, or initiative..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-post-btn">
              <i className="fas fa-paper-plane"></i> Publish Post
            </button>
          </form>
        </div>
      )}

      <div className="posts-section">
        <h2 className="section-title"><i className="fas fa-comments"></i> Community Posts</h2>
        
        {loading ? (
          <div className="no-posts">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="no-posts">
            <i className="fas fa-seedling"></i>
            <p>No posts yet. Be the first to share your environmental awareness story!</p>
          </div>
        ) : (
          <div className="posts-grid">
            {sortedPosts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <span className={`post-category ${post.category}`}>
                    {post.category === 'waste' && <i className="fas fa-recycle"></i>}
                    {post.category === 'biodiversity' && <i className="fas fa-leaf"></i>}
                    {post.category === 'health' && <i className="fas fa-heartbeat"></i>}
                    {post.category === 'orgs' && <i className="fas fa-users"></i>}
                    {post.category === 'other' && <i className="fas fa-globe"></i>}
                    {post.category}
                  </span>
                  <span className="post-date">{post.date}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-content">{post.content}</p>
                <div className="post-footer">
                  <span className="post-author">
                    <i className="fas fa-user-circle"></i> {post.author}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Post;
