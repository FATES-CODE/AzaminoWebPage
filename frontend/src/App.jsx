import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Values from './components/Values';
import UdfMatch from './components/UdfMatch';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';

function App() {
  const [quizKey, setQuizKey] = useState(0);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);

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

  return (
    <div>
      <Header />
      <Hero />
      <Values />
      <UdfMatch key={quizKey} onMatchCompleted={handleMatchCompleted} />
      <Contact 
        formData={formData} 
        setFormData={setFormData} 
        onSubmitSuccess={handleSubmitSuccess} 
      />
      <Footer />
      <VideoModal videoUrl={currentVideoUrl} onClose={() => setCurrentVideoUrl(null)} />
    </div>
  );
}

export default App;