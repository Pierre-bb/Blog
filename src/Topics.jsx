import { useState } from 'react';
import { topicsData } from './data';

function Topics({ onOpenModal }) {
  const [filter, setFilter] = useState('all');

  const filteredTopics = filter === 'all' 
    ? topicsData 
    : topicsData.filter(t => t.category === filter);

  return (
    <div className="topics-page">
      <div className="page-header">
        <h1><i className="fas fa-leaf"></i> Environmental Topics</h1>
        <p>Explore comprehensive articles on Philippine environmental issues, from waste management to biodiversity conservation.</p>
      </div>

      <div className="filter-chips">
        <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          <i className="fas fa-globe-asia"></i> All
        </button>
        <button className={`chip ${filter === 'waste' ? 'active' : ''}`} onClick={() => setFilter('waste')}>
          <i className="fas fa-trash-can"></i> Waste
        </button>
        <button className={`chip ${filter === 'orgs' ? 'active' : ''}`} onClick={() => setFilter('orgs')}>
          <i className="fas fa-hand-holding-heart"></i> Orgs & Movements
        </button>
        <button className={`chip ${filter === 'health' ? 'active' : ''}`} onClick={() => setFilter('health')}>
          <i className="fas fa-hospital-user"></i> Health & Learning
        </button>
        <button className={`chip ${filter === 'biodiversity' ? 'active' : ''}`} onClick={() => setFilter('biodiversity')}>
          <i className="fas fa-dove"></i> Biodiversity
        </button>
      </div>

      <div className="cards-grid">
        {filteredTopics.map((topic, idx) => (
          <div key={topic.id} className="card" style={{ '--i': idx + 1 }}>
            <div className="card-img" style={{ backgroundImage: `url('${topic.img}')` }}></div>
            <div className="card-content">
              <h3 className="card-title">{topic.title}</h3>
              <p className="card-desc">{topic.desc}</p>
              <button className="read-more" onClick={() => onOpenModal(topic)}>
                Read more <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Topics;
