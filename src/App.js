import React from 'react';
import './App.css';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import CallToAction from './components/CallToAction';


function App() {
  return (
    <div className="App">
      <Hero />
      <Features />
      <Gallery />
      <CallToAction />
    </div>
  );
}


export default App;