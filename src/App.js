
import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

import './App.css';

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 — PAGE NOT FOUND</span>
      <h1>This page doesn't exist.</h1>
      <p>Let's get you back to exploring.</p>
      <a className="primary-button" href="/">
        Back to home
      </a>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
