import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Palaces from './pages/Palaces';
import Tombs from './pages/Tombs';
import Museums from './pages/Museums';
import Alleyways from './pages/Alleyways';
import Booking from './pages/Booking';
import Reviews from './pages/Reviews';
import Admin from './pages/Admin';
import Inquiry from './pages/Inquiry';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/palaces" element={<Palaces />} />
          <Route path="/tombs-shrine" element={<Tombs />} />
          <Route path="/museums" element={<Museums />} />
          <Route path="/alleyways" element={<Alleyways />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/inquiry" element={<Inquiry />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
