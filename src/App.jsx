import { useState, useEffect } from 'react';
import './App.css';
import { topicsData, latestArticles } from './data';
import Topics from './Topics';
import About from './About';
import Post from './Post';
import TopicDetail from './TopicDetail';
import Gallery from './Gallery';
import Loading from './Loading';
import { LanguageToggle, translations } from './LanguageToggle';
import ScrollToTop from './ScrollToTop';
import DarkModeToggle from './DarkModeToggle';
import ReadingProgress from './ReadingProgress';
import Chatbot from './Chatbot';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [detailTopic, setDetailTopic] = useState(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then((registration) => {
          console.log('Service Worker registered');
          
          // Check for updates immediately and every 5 minutes
          registration.update();
          setInterval(() => {
            registration.update();
          }, 300000);
          
          // Listen for updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New version available, reload page
                console.log('New version available, reloading...');
                window.location.reload();
              }
            });
          });
        })
        .catch((err) => console.log('Service Worker registration failed:', err));
    }

    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);

    const handleLanguageChange = (e) => {
      setLanguage(e.detail);
    };
    window.addEventListener('languageChange', handleLanguageChange);

    setTimeout(() => setLoading(false), 1000);

    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const openModal = (topic) => {
    setSelectedTopic(topic);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedTopic(null);
  };

  const openTopicDetail = (topic) => {
    setDetailTopic(topic);
    setModalOpen(false);
  };

  const closeTopicDetail = () => {
    setDetailTopic(null);
  };

  const nextFeatured = () => {
    if (featuredIndex + 3 < topicsData.length) {
      setFeaturedIndex(featuredIndex + 3);
    }
  };

  const prevFeatured = () => {
    if (featuredIndex - 3 >= 0) {
      setFeaturedIndex(featuredIndex - 3);
    }
  };

  const t = translations[language];

  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <ReadingProgress />
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <i className="fas fa-seedling"></i>
            <span>LIKHA</span>
          </div>
          <div className="nav-links">
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); closeTopicDetail(); }}>{t.home}</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('topics'); closeTopicDetail(); }}>{t.topics}</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('gallery'); closeTopicDetail(); }}>Gallery</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('post'); closeTopicDetail(); }}>{t.share}</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); closeTopicDetail(); }}>{t.about}</a>
            <LanguageToggle />
            <DarkModeToggle />
          </div>
        </nav>

        {currentPage === 'home' && !detailTopic && (
          <>
            <div className="blog-header">
              <h1 className="blog-title">{t.blogTitle}</h1>
              <p className="blog-intro">
                {t.blogIntro}
              </p>
            </div>

            <div className="hero">
              <div className="hero-content">
                <div className="hero-text">
                  <div className="hero-badge">
                    <i className="fas fa-mountain-sun"></i> Philippines · Archipelagic Nation
                  </div>
                  <h1>Protecting Our Environment, Securing Our Future</h1>
                  <p>Exploring waste management, biodiversity conservation, and environmental health across the Philippines. From policy gaps to grassroots solutions—stories grounded in science and community action.</p>
                </div>
                <div className="hero-image" style={{ backgroundImage: "url('https://static.wixstatic.com/media/c686153caaf18996b51eb64b3652ea67.jpg/v1/fill/w_999,h_667,al_c,q_85,enc_avif,quality_auto/c686153caaf18996b51eb64b3652ea67.jpg')" }}></div>
              </div>
            </div>

            <h2 className="section-title"><i className="fas fa-leaf"></i> {t.featuredTopics}</h2>
            <div className="featured-wrapper">
              <button className="carousel-btn left" onClick={prevFeatured} disabled={featuredIndex === 0}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <div className="cards-grid">
                {topicsData.slice(featuredIndex, featuredIndex + 3).map((topic, idx) => (
                  <div key={topic.id} className="card" style={{ '--i': idx + 1 }}>
                    <div className="card-img" style={{ backgroundImage: `url('${topic.img}')` }}></div>
                    <div className="card-content">
                      <h3 className="card-title">{topic.title}</h3>
                      <p className="card-desc">{topic.desc.substring(0, 105)}…</p>
                      <button className="read-more" onClick={() => openModal(topic)}>
                        {t.readMore} <i className="fas fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="carousel-btn right" onClick={nextFeatured} disabled={featuredIndex + 3 >= topicsData.length}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>

            <h2 className="section-title"><i className="fas fa-newspaper"></i> {t.latestArticles}</h2>
            <div className="latest-grid">
              {latestArticles.map((article, idx) => (
                <div key={idx} className="latest-item">
                  <div className="latest-thumb" style={{ backgroundImage: `url('${article.thumb}')` }}></div>
                  <div className="latest-preview">
                    <h4><i className="fas fa-feather-alt" style={{ fontSize: '0.8rem', marginRight: '6px' }}></i> {article.title}</h4>
                    <p>{article.preview}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {currentPage === 'topics' && !detailTopic && <Topics onOpenModal={openModal} />}
        {currentPage === 'gallery' && <Gallery />}
        {currentPage === 'post' && <Post />}
        {currentPage === 'about' && <About />}

        {detailTopic && <TopicDetail topic={detailTopic} onBack={closeTopicDetail} />}

        <footer className="footer">
          <div className="footer-inner">
            <div className="quote">
              <i className="fas fa-quote-left" style={{ marginRight: '8px', opacity: 0.7 }}></i> 
              {t.footerQuote}
            </div>
          </div>
          <div className="footer-copyright">
            {t.footerCopyright}
          </div>
        </footer>
      </div>

      <ScrollToTop />
      <Chatbot />

      <div className={`modal-overlay ${modalOpen ? 'active' : ''}`} onClick={closeModal}>
        <div className="article-modal" onClick={(e) => e.stopPropagation()}>
          <button className="close-modal" onClick={closeModal}>&times;</button>
          {selectedTopic && (
            <>
              <h2><i className="fas fa-tree"></i> {selectedTopic.articleContent.heading}</h2>
              <h3>{selectedTopic.articleContent.subhead}</h3>
              {selectedTopic.articleContent.summary && (
                <div className="modal-summary">
                  <strong><i className="fas fa-file-alt"></i> Summary:</strong>
                  <p>{selectedTopic.articleContent.summary}</p>
                </div>
              )}
              <div className="refs">
                <strong><i className="fas fa-graduation-cap"></i> Academic references & sources:</strong>
                <ul>
                  {selectedTopic.articleContent.references.map((ref, idx) => (
                    <li key={idx} style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}>{ref}</li>
                  ))}
                </ul>
                <p><i className="fas fa-book-open"></i> Structured for educational & research purposes.</p>
              </div>
              <button className="learn-more-btn" onClick={() => openTopicDetail(selectedTopic)}>
                <i className="fas fa-arrow-right"></i> {t.learnMore}
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
