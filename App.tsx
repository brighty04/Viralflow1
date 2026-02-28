import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { Editor } from './pages/Editor';
import { ViewState, VideoIdea } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);
  const [selectedIdea, setSelectedIdea] = useState<VideoIdea | null>(null);

  const handleLogin = () => {
    setCurrentView(ViewState.DASHBOARD);
  };

  const handleLogout = () => {
    setCurrentView(ViewState.LANDING);
    setSelectedIdea(null);
  };

  const handleUseIdea = (idea: VideoIdea) => {
    setSelectedIdea(idea);
    setCurrentView(ViewState.GENERATOR);
  };

  const handleClearIdea = () => {
    setSelectedIdea(null);
  };

  if (currentView === ViewState.LANDING) {
    return (
      <LandingPage 
        onGetStarted={() => setCurrentView(ViewState.LOGIN)} 
        onLogin={() => setCurrentView(ViewState.LOGIN)}
      />
    );
  }

  if (currentView === ViewState.LOGIN) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      setView={setCurrentView} 
      onLogout={handleLogout}
    >
      {currentView === ViewState.DASHBOARD && (
        <Dashboard onUseIdea={handleUseIdea} />
      )}

      {currentView === ViewState.GENERATOR && (
        <Editor 
          initialIdea={selectedIdea} 
          onClearIdea={handleClearIdea} 
        />
      )}
    </Layout>
  );
}

export default App;