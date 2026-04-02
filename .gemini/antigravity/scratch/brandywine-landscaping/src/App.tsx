import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import ServicesOverview from './pages/ServicesOverview';
import LandscapeDesign from './pages/LandscapeDesign';
import Hardscaping from './pages/Hardscaping';
import LawnMaintenance from './pages/LawnMaintenance';
import ServiceAreas from './pages/ServiceAreas';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<ServicesOverview />} />
          <Route path="services/landscape-design" element={<LandscapeDesign />} />
          <Route path="services/hardscaping" element={<Hardscaping />} />
          <Route path="services/lawn-maintenance" element={<LawnMaintenance />} />
          <Route path="service-areas" element={<ServiceAreas />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
