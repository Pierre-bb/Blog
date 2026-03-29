function TopicDetail({ topic, onBack }) {
  return (
    <div className="topic-detail-page">
      <button className="back-btn" onClick={onBack}>
        <i className="fas fa-arrow-left"></i> Back to Topics
      </button>

      <div className="topic-detail-header">
        <div className="topic-detail-image" style={{ backgroundImage: `url('${topic.img}')` }}></div>
        <div className="topic-detail-intro">
          <h1>{topic.title}</h1>
          <p className="topic-category-badge">
            {topic.category === 'waste' && <i className="fas fa-recycle"></i>}
            {topic.category === 'biodiversity' && <i className="fas fa-leaf"></i>}
            {topic.category === 'health' && <i className="fas fa-heartbeat"></i>}
            {topic.category === 'orgs' && <i className="fas fa-users"></i>}
            {topic.category}
          </p>
        </div>
      </div>

      <div className="topic-detail-content">
        <section className="detail-section">
          <h2><i className="fas fa-info-circle"></i> Overview</h2>
          <p>{topic.desc}</p>
        </section>

        <section className="detail-section">
          <h2><i className="fas fa-book-open"></i> {topic.articleContent.heading}</h2>
          <h3>{topic.articleContent.subhead}</h3>
          <p>{topic.articleContent.body}</p>
        </section>

        <section className="detail-section">
          <h2><i className="fas fa-lightbulb"></i> Key Insights</h2>
          <div className="insights-grid">
            {topic.category === 'waste' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-chart-line"></i>
                  <h4>Daily Generation</h4>
                  <p>Metro Manila produces 9,300 tons of waste daily, requiring urgent circular economy solutions.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-recycle"></i>
                  <h4>Recycling Rate</h4>
                  <p>Only 40% of waste is properly recycled despite R.A. 9003 implementation.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-hands-helping"></i>
                  <h4>Community Action</h4>
                  <p>Barangay-led initiatives show promising results in waste segregation and reduction.</p>
                </div>
              </>
            )}
            {topic.category === 'orgs' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-tree"></i>
                  <h4>Haribon Foundation</h4>
                  <p>Leading reforestation campaigns and biodiversity conservation across the Philippines.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-bullhorn"></i>
                  <h4>Kalikasan Network</h4>
                  <p>Amplifying indigenous voices and protecting ancestral lands from exploitation.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-users"></i>
                  <h4>Youth Movement</h4>
                  <p>YACAP mobilizes young Filipinos for climate strikes and environmental advocacy.</p>
                </div>
              </>
            )}
            {topic.category === 'health' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-lungs"></i>
                  <h4>Air Quality</h4>
                  <p>Poor air quality in Metro Manila correlates with rising pediatric asthma cases.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-graduation-cap"></i>
                  <h4>Education</h4>
                  <p>Environmental literacy integrated into curriculum fosters watershed protection awareness.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-leaf"></i>
                  <h4>Green Spaces</h4>
                  <p>Community health programs show green spaces mitigate heat stress and improve wellbeing.</p>
                </div>
              </>
            )}
            {topic.category === 'biodiversity' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-globe-asia"></i>
                  <h4>Biodiversity Hotspot</h4>
                  <p>Philippines hosts 5% of world's flora with high endemism rates.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-exclamation-triangle"></i>
                  <h4>Threats</h4>
                  <p>Deforestation and illegal fishing threaten Philippine Eagle, tamaraw, and marine life.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-shield-alt"></i>
                  <h4>Conservation</h4>
                  <p>Community-led marine protected areas and indigenous forest management show success.</p>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="detail-section">
          <h2><i className="fas fa-tasks"></i> What You Can Do</h2>
          <ul className="action-list">
            {topic.category === 'waste' && (
              <>
                <li><i className="fas fa-check-circle"></i> Practice proper waste segregation at home</li>
                <li><i className="fas fa-check-circle"></i> Support local zero-waste initiatives</li>
                <li><i className="fas fa-check-circle"></i> Reduce single-use plastics in daily life</li>
                <li><i className="fas fa-check-circle"></i> Participate in community cleanup drives</li>
              </>
            )}
            {topic.category === 'orgs' && (
              <>
                <li><i className="fas fa-check-circle"></i> Volunteer with environmental organizations</li>
                <li><i className="fas fa-check-circle"></i> Support indigenous land rights campaigns</li>
                <li><i className="fas fa-check-circle"></i> Join climate strikes and peaceful protests</li>
                <li><i className="fas fa-check-circle"></i> Donate to conservation foundations</li>
              </>
            )}
            {topic.category === 'health' && (
              <>
                <li><i className="fas fa-check-circle"></i> Advocate for clean air policies in your community</li>
                <li><i className="fas fa-check-circle"></i> Create or maintain green spaces in urban areas</li>
                <li><i className="fas fa-check-circle"></i> Educate others about environmental health links</li>
                <li><i className="fas fa-check-circle"></i> Support sustainable agriculture programs</li>
              </>
            )}
            {topic.category === 'biodiversity' && (
              <>
                <li><i className="fas fa-check-circle"></i> Support wildlife conservation efforts</li>
                <li><i className="fas fa-check-circle"></i> Avoid products from illegal wildlife trade</li>
                <li><i className="fas fa-check-circle"></i> Practice responsible eco-tourism</li>
                <li><i className="fas fa-check-circle"></i> Plant native species in your area</li>
              </>
            )}
          </ul>
        </section>

        <section className="detail-section refs-section">
          <h2><i className="fas fa-graduation-cap"></i> Academic References & Sources</h2>
          <ul className="references-list">
            {topic.articleContent.references.map((ref, idx) => (
              <li key={idx}><i className="fas fa-book"></i> {ref}</li>
            ))}
          </ul>
          <p className="refs-note">
            <i className="fas fa-info-circle"></i> All content is structured for educational and research purposes.
          </p>
        </section>
      </div>
    </div>
  );
}

export default TopicDetail;
