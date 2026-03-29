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
                  <i className="fas fa-exclamation-triangle"></i>
                  <h4>Landfill Collapses</h4>
                  <p>Recent landfill collapses in Rizal and Cebu in 2026 highlight the growing solid waste crisis.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-chart-line"></i>
                  <h4>Implementation Gaps</h4>
                  <p>Despite RA 9003 since 2000, only 53% of waste is properly disposed in sanitary landfills.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-recycle"></i>
                  <h4>Circular Economy</h4>
                  <p>Government pushing for circular economy and Extended Producer Responsibility Act to hold manufacturers accountable.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-fire"></i>
                  <h4>Waste-to-Energy</h4>
                  <p>WtE technology considered as short-term solution, though critics worry it may weaken recycling efforts.</p>
                </div>
              </>
            )}
            {topic.category === 'orgs' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-lightbulb"></i>
                  <h4>WWF-Philippines</h4>
                  <p>Known for Earth Hour movement, encouraging energy conservation while protecting oceans and food resources.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-wind"></i>
                  <h4>Greenpeace Philippines</h4>
                  <p>Pushes for stronger environmental policies, urging companies to reduce single-use plastics and shift to renewable energy.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-tree"></i>
                  <h4>Haribon Foundation</h4>
                  <p>Focuses on forest restoration by planting native trees and protecting endangered species like the Philippine Eagle.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-recycle"></i>
                  <h4>Mother Earth Foundation</h4>
                  <p>Works with local communities promoting waste segregation and zero-waste lifestyle through composting and recycling.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-balance-scale"></i>
                  <h4>EcoWaste Coalition</h4>
                  <p>Ensures local governments follow waste management laws and environmental regulations.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-water"></i>
                  <h4>Oceana</h4>
                  <p>Monitors and protects marine ecosystems from harmful practices like illegal fishing.</p>
                </div>
              </>
            )}
            {topic.category === 'health' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-wind"></i>
                  <h4>Disaster Impact</h4>
                  <p>Typhoons and droughts damage farms and reduce food supply, making it difficult for families to access nutritious meals.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-pills"></i>
                  <h4>Nutrition Critical</h4>
                  <p>Proper nutrition essential for HIV treatment effectiveness and maintaining strong immune systems.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-exclamation-circle"></i>
                  <h4>Harmful Coping</h4>
                  <p>Loss of income leads families to overuse natural resources or illegal logging, damaging environment further.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-leaf"></i>
                  <h4>Sustainable Systems</h4>
                  <p>Clean water, healthy land, and stable food sources create safer environment for vulnerable communities.</p>
                </div>
              </>
            )}
            {topic.category === 'education' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-book-open"></i>
                  <h4>National Action Plan</h4>
                  <p>Environmental lessons integrated into everyday subjects through the National Environmental Education Action Plan.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-hands-helping"></i>
                  <h4>Active Participation</h4>
                  <p>Students engage in tree planting, community clean-ups, and water conservation activities beyond textbooks.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-heartbeat"></i>
                  <h4>Health Connection</h4>
                  <p>Air and water pollution discussed in relation to human health effects, promoting sustainable habits early.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-shield-virus"></i>
                  <h4>One Health Approach</h4>
                  <p>Teaches relationship between environmental damage and disease spread, especially in climate change context.</p>
                </div>
              </>
            )}
            {topic.category === 'biodiversity' && (
              <>
                <div className="insight-card">
                  <i className="fas fa-bug"></i>
                  <h4>Natural Services</h4>
                  <p>Insects pollinate large portion of world's crops, wetlands filter drinking water—when damaged, food and water suffer.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-prescription-bottle"></i>
                  <h4>Medicine Threat</h4>
                  <p>Over half of modern drugs come from natural sources; species disappearance means losing potential cures.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-virus"></i>
                  <h4>Disease Risk</h4>
                  <p>Habitat destruction brings wildlife closer to humans, increasing spread of dangerous new diseases.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-shield-alt"></i>
                  <h4>Natural Barriers</h4>
                  <p>Mangroves and forests protect from typhoons and flooding; their loss makes disasters more destructive and costly.</p>
                </div>
                <div className="insight-card">
                  <i className="fas fa-dollar-sign"></i>
                  <h4>Economic Impact</h4>
                  <p>Loss of ecosystems affects agriculture and water systems, leading to rising food prices and economic vulnerability.</p>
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
                <li><i className="fas fa-check-circle"></i> Support local government units in implementing RA 9003 waste management plans</li>
                <li><i className="fas fa-check-circle"></i> Practice proper waste segregation and use sanitary landfills</li>
                <li><i className="fas fa-check-circle"></i> Advocate for Extended Producer Responsibility to hold manufacturers accountable</li>
                <li><i className="fas fa-check-circle"></i> Support circular economy initiatives and reduce waste at source</li>
              </>
            )}
            {topic.category === 'orgs' && (
              <>
                <li><i className="fas fa-check-circle"></i> Participate in Earth Hour and energy conservation initiatives</li>
                <li><i className="fas fa-check-circle"></i> Reduce single-use plastics and support renewable energy</li>
                <li><i className="fas fa-check-circle"></i> Join tree planting activities and native species restoration</li>
                <li><i className="fas fa-check-circle"></i> Practice proper waste segregation at home and in your community</li>
                <li><i className="fas fa-check-circle"></i> Support zero-waste lifestyle through composting and recycling</li>
                <li><i className="fas fa-check-circle"></i> Report illegal fishing and help protect marine ecosystems</li>
              </>
            )}
            {topic.category === 'health' && (
              <>
                <li><i className="fas fa-check-circle"></i> Support disaster preparedness to protect farms and food supply</li>
                <li><i className="fas fa-check-circle"></i> Ensure access to nutritious meals for vulnerable families</li>
                <li><i className="fas fa-check-circle"></i> Avoid harmful practices like illegal logging and resource overuse</li>
                <li><i className="fas fa-check-circle"></i> Protect natural resources to support sustainable food systems</li>
                <li><i className="fas fa-check-circle"></i> Maintain clean water and healthy land for resilient communities</li>
              </>
            )}
            {topic.category === 'education' && (
              <>
                <li><i className="fas fa-check-circle"></i> Participate in tree planting and community clean-up activities</li>
                <li><i className="fas fa-check-circle"></i> Practice water conservation at home and school</li>
                <li><i className="fas fa-check-circle"></i> Learn about air and water pollution effects on health</li>
                <li><i className="fas fa-check-circle"></i> Adopt sustainable habits early and share knowledge with others</li>
                <li><i className="fas fa-check-circle"></i> Understand the One Health approach connecting environment and disease prevention</li>
              </>
            )}
            {topic.category === 'biodiversity' && (
              <>
                <li><i className="fas fa-check-circle"></i> Protect pollinators and wetlands that support food and water systems</li>
                <li><i className="fas fa-check-circle"></i> Support conservation of plant and animal species for future medicine</li>
                <li><i className="fas fa-check-circle"></i> Prevent habitat destruction to reduce disease transmission risks</li>
                <li><i className="fas fa-check-circle"></i> Preserve mangroves and forests as natural barriers against disasters</li>
                <li><i className="fas fa-check-circle"></i> Advocate for ecosystem protection to stabilize food prices and economy</li>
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
