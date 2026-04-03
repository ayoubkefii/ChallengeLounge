import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import './styles.css';
import App from './App';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Atmosphere from './pages/Atmosphere';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="menu" element={<Menu />} />
            <Route path="atmosphere" element={<Atmosphere />} />
            <Route path="reservations" element={<Reservations />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
