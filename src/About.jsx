function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1><i className="fas fa-seedling"></i> About Likha</h1>
        <p>Environmental journalism rooted in science and community</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2><i className="fas fa-bullseye"></i> Our Mission</h2>
          <p>
            Likha is dedicated to raising awareness about environmental issues affecting the Philippines. 
            Through evidence-based journalism and community stories, we aim to educate and inspire action 
            towards a more sustainable future for our archipelago.
          </p>
        </section>

        <section className="about-section">
          <h2><i className="fas fa-heart"></i> Our Values</h2>
          <div className="values-grid" style={{ display: 'flex', flexWrap: 'nowrap', gap: '2rem', overflowX: 'auto' }}>
            <div className="value-card">
              <i className="fas fa-microscope"></i>
              <h3>Science-Based</h3>
              <p>All our content is grounded in scientific research and academic sources.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-users"></i>
              <h3>Community-Focused</h3>
              <p>We highlight grassroots movements and local environmental initiatives.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-book-open"></i>
              <h3>Educational</h3>
              <p>We provide accessible information to empower informed environmental action.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-leaf"></i>
              <h3>Sustainable</h3>
              <p>We promote solutions that balance ecological health with community needs.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2><i className="fas fa-map-marked-alt"></i> Our Focus Areas</h2>
          <ul className="focus-list">
            <li><i className="fas fa-recycle"></i> Waste Management & Circular Economy</li>
            <li><i className="fas fa-tree"></i> Biodiversity Conservation</li>
            <li><i className="fas fa-hand-holding-heart"></i> Environmental Organizations & Movements</li>
            <li><i className="fas fa-heartbeat"></i> Environmental Health & Education</li>
            <li><i className="fas fa-water"></i> Marine & Coastal Protection</li>
            <li><i className="fas fa-mountain"></i> Indigenous Land Rights & Forest Management</li>
          </ul>
        </section>

        <section className="about-section">
          <h2><i className="fas fa-quote-left"></i> Why "Likha"?</h2>
          <p>
            "Likha" means "creation" or "to create" in Filipino. We believe in creating awareness, 
            creating change, and creating a better future for the Philippine environment. Every article 
            we publish is an act of creation—bringing together research, stories, and solutions to 
            inspire environmental stewardship across our islands.
          </p>
        </section>

        <div className="about-cta">
          <i className="fas fa-seedling" style={{ fontSize: '3rem', color: 'var(--forest)', marginBottom: '20px' }}></i>
          <h3>Join the Movement</h3>
          <p>Together, we can protect what remains and restore what we've lost.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
