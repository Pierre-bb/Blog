import { useState } from 'react';
import { topicsData } from './data';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Flatten all images with topic info
  const allImages = topicsData.flatMap(topic => 
    (topic.gallery || [topic.img]).map((img, index) => ({
      url: img,
      topic: topic,
      imageIndex: index,
      totalImages: topic.gallery ? topic.gallery.length : 1
    }))
  );

  const openImage = (imageData, index) => {
    setSelectedImage(imageData);
    setCurrentImageIndex(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % allImages.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(allImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(allImages[prevIndex]);
  };

  return (
    <div className="gallery-page">
      <div className="page-header">
        <h1><i className="fas fa-images"></i> Environmental Gallery</h1>
        <p>Explore visual documentation of environmental challenges and conservation efforts in the Philippines</p>
      </div>

      {/* Group by topic */}
      {topicsData.map((topic) => (
        <div key={topic.id} className="gallery-topic-section">
          <h2 className="gallery-topic-title">
            <span className={`gallery-category ${topic.category}`}>
              {topic.category === 'waste' && <i className="fas fa-recycle"></i>}
              {topic.category === 'orgs' && <i className="fas fa-users"></i>}
              {topic.category === 'education' && <i className="fas fa-graduation-cap"></i>}
              {topic.category === 'health' && <i className="fas fa-heartbeat"></i>}
              {topic.category === 'biodiversity' && <i className="fas fa-leaf"></i>}
              {topic.category}
            </span>
            {topic.title}
          </h2>
          
          <div className="gallery-grid">
            {(topic.gallery || [topic.img]).map((img, imgIndex) => {
              const globalIndex = allImages.findIndex(
                item => item.url === img && item.topic.id === topic.id
              );
              
              return (
                <div 
                  key={imgIndex} 
                  className="gallery-item"
                  onClick={() => openImage(allImages[globalIndex], globalIndex)}
                >
                  <div 
                    className="gallery-image"
                    style={{ backgroundImage: `url('${img}')` }}
                  >
                    <div className="gallery-overlay">
                      <i className="fas fa-search-plus"></i>
                    </div>
                  </div>
                  <div className="gallery-info">
                    <span className="image-number">
                      Image {imgIndex + 1} of {topic.gallery ? topic.gallery.length : 1}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Image Modal */}
      {selectedImage && (
        <div className="gallery-modal" onClick={closeImage}>
          <button className="gallery-close" onClick={closeImage}>
            <i className="fas fa-times"></i>
          </button>
          
          <button className="gallery-nav gallery-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
            <i className="fas fa-chevron-left"></i>
          </button>
          
          <button className="gallery-nav gallery-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
            <i className="fas fa-chevron-right"></i>
          </button>

          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <div 
              className="gallery-modal-image"
              style={{ backgroundImage: `url('${selectedImage.url}')` }}
            ></div>
            
            <div className="gallery-modal-info">
              <span className={`gallery-category ${selectedImage.topic.category}`}>
                {selectedImage.topic.category === 'waste' && <i className="fas fa-recycle"></i>}
                {selectedImage.topic.category === 'orgs' && <i className="fas fa-users"></i>}
                {selectedImage.topic.category === 'education' && <i className="fas fa-graduation-cap"></i>}
                {selectedImage.topic.category === 'health' && <i className="fas fa-heartbeat"></i>}
                {selectedImage.topic.category === 'biodiversity' && <i className="fas fa-leaf"></i>}
                {selectedImage.topic.category}
              </span>
              <h2>{selectedImage.topic.title}</h2>
              <p className="image-counter">
                Image {selectedImage.imageIndex + 1} of {selectedImage.totalImages}
              </p>
              <p>{selectedImage.topic.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
