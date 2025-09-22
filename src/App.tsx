import React from 'react';
import { ThemeProvider } from './components/resume/ThemeProvider';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ResumeBuilder } from './components/resume/ResumeBuilder';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [showBuilder, setShowBuilder] = useLocalStorage('show-builder', false);

  const handleStart = () => {
    setShowBuilder(true);
  };

  const handleBack = () => {
    setShowBuilder(false);
  };

  return ( 
    <ThemeProvider>
      {showBuilder ? (
        <ResumeBuilder onBack={handleBack} />
      ) : (
        <WelcomeScreen onStart={handleStart} />
      )}
    </ThemeProvider>
  );
}

export default App;