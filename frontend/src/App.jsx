import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import Values from './components/Values';
import UdfMatch from './components/UdfMatch';
import Network from './components/network';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';

// Import subpage components
import Greeting from './pages/Greeting';
import CompanyOverview from './pages/CompanyOverview';
import CI from './pages/CI';
import CareFood from './pages/CareFood';
import Product1 from './pages/Product1';
import Product2 from './pages/Product2';
import Inquiry from './pages/Inquiry';
import Location from './pages/Location';
import WorkGuide from './pages/WorkGuide';
import Shortcuts from './pages/Shortcuts';
import Partners from './pages/Partners';

function App() {
  const [quizKey, setQuizKey] = useState(0);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const [formData, setFormData] = useState({
    clientName: '',
    phoneNumber: '',
    swallowLevel: '',
    hasDisease: '없음',
    preferredDiet: '연화식 (Soft Diet)',
    additionalMessage: ''
  });

  const handleMatchCompleted = (matchedData) => {
    setFormData(prev => ({
      ...prev,
      ...matchedData
    }));
  };

  const handleSubmitSuccess = () => {
    setFormData({
      clientName: '',
      phoneNumber: '',
      swallowLevel: '',
      hasDisease: '없음',
      preferredDiet: '연화식 (Soft Diet)',
      additionalMessage: ''
    });
    setQuizKey(prev => prev + 1); // Reset UdfMatch internal state by key change
  };

  const renderContent = () => {
    switch (route) {
      case '#/about/greeting':
        return <Greeting />;
      case '#/about/overview':
        return <CompanyOverview />;
      case '#/about/ci':
        return <CI />;
      case '#/brand/carefood':
        return <CareFood />;
      case '#/brand/product1':
        return <Product1 />;
      case '#/brand/product2':
        return <Product2 />;
      case '#/news/inquiry':
        return <Inquiry />;
      case '#/news/location':
        return <Location />;
      case '#/community/guide':
        return <WorkGuide />;
      case '#/community/shortcut':
        return <Shortcuts />;
      case '#/community/partners':
        return <Partners />;
      default:
        return (
          <>
            <Hero />
            <BrandIntro />
            <Values />
            <Network />
            <Contact
              formData={formData}
              setFormData={setFormData}
              onSubmitSuccess={handleSubmitSuccess}
            />
          </>
        );
    }
  };

  return (
    <div>
      <Header />
      {renderContent()}
      <Footer />
      {currentVideoUrl && (
        <VideoModal videoUrl={currentVideoUrl} onClose={() => setCurrentVideoUrl(null)} />
      )}
    </div>
  );
}

export default App;