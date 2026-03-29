import { useState } from 'react';

const translations = {
  en: {
    home: 'Home',
    topics: 'Topics',
    share: 'Share',
    about: 'About',
    heroTitle: 'Regenerating islands, rewilding tomorrow.',
    heroDesc: 'Deep dives into sustainability, grassroots movements, and biodiversity from Luzon to Mindanao. Stories rooted in science and community.',
    featuredTopics: 'Featured topics',
    latestArticles: 'Latest articles',
    readMore: 'Read more',
    learnMore: 'Learn More',
    backToTopics: 'Back to Topics',
    createPost: 'Create New Post',
    communityPosts: 'Community Posts',
    loading: 'Loading...',
    noPostsYet: 'No posts yet. Be the first to share your environmental awareness story!',
    blogTitle: 'EcoVoice: Stories for a Sustainable Tomorrow',
    blogIntro: 'Welcome to our environmental awareness blog, where we explore the pressing ecological challenges facing our planet and share actionable insights to inspire positive change. Join us in discovering how individual actions and collective efforts can create a more sustainable future for generations to come.',
    footerQuote: 'The most ecological action is to protect what remains — and restore what we\'ve lost.',
    footerCopyright: '© 2026 Likha · Environmental Blog for Awareness'
  },
  tl: {
    home: 'Tahanan',
    topics: 'Mga Paksa',
    share: 'Ibahagi',
    about: 'Tungkol',
    heroTitle: 'Muling pagbuhay ng mga isla, muling paglikas bukas.',
    heroDesc: 'Malalim na pagsisiyasat sa sustainability, grassroots movements, at biodiversity mula Luzon hanggang Mindanao. Mga kuwentong nakaugat sa agham at komunidad.',
    featuredTopics: 'Mga Pangunahing Paksa',
    latestArticles: 'Pinakabagong Artikulo',
    readMore: 'Magbasa pa',
    learnMore: 'Matuto pa',
    backToTopics: 'Bumalik sa Mga Paksa',
    createPost: 'Lumikha ng Bagong Post',
    communityPosts: 'Mga Post ng Komunidad',
    loading: 'Naglo-load...',
    noPostsYet: 'Walang post pa. Maging una na magbahagi ng iyong kuwento tungkol sa kapaligiran!',
    blogTitle: 'EcoVoice: Mga Kuwento para sa Sustainable na Bukas',
    blogIntro: 'Maligayang pagdating sa aming blog tungkol sa kamalayan sa kapaligiran, kung saan tinutuklas natin ang mga mahalagang hamon sa ekolohiya na kinakaharap ng ating planeta at nagbabahagi ng mga praktikal na pananaw upang magbigay ng inspirasyon sa positibong pagbabago. Samahan kami sa pagtuklas kung paano ang mga indibidwal na aksyon at sama-samang pagsisikap ay maaaring lumikha ng mas sustainable na kinabukasan para sa mga susunod na henerasyon.',
    footerQuote: 'Ang pinaka-ekolohikal na aksyon ay protektahan ang natitira — at ibalik ang nawala sa atin.',
    footerCopyright: '© 2026 Likha · Blog sa Kapaligiran para sa Kamalayan'
  }
};

function LanguageToggle() {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'tl' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    window.dispatchEvent(new CustomEvent('languageChange', { detail: newLang }));
  };

  return (
    <button className="language-toggle" onClick={toggleLanguage} title={language === 'en' ? 'Switch to Tagalog' : 'Lumipat sa English'}>
      <i className="fas fa-language"></i>
      <span>{language === 'en' ? 'TL' : 'EN'}</span>
    </button>
  );
}

export { LanguageToggle, translations };
