import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import HowToStart from './pages/HowToStart';
import LearningPaths from './pages/LearningPaths';
import Tools from './pages/Tools';
import Glossary from './pages/Glossary';
import Tips from './pages/Tips';
import FAQ from './pages/FAQ';
import Frontend from './pages/fields/Frontend';
import Backend from './pages/fields/Backend';
import AI from './pages/fields/AI';
import CyberSecurity from './pages/fields/CyberSecurity';
import Mobile from './pages/fields/Mobile';
import GameDev from './pages/fields/GameDev';
import DataScience from './pages/fields/DataScience';
import Blockchain from './pages/fields/Blockchain';
import DevOps from './pages/fields/DevOps';
import Testing from './pages/fields/Testing';
import IoT from './pages/fields/IoT';
import UXUI from './pages/fields/UXUI';
import ARVR from './pages/fields/ARVR';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/how-to-start" element={<HowToStart />} />
          <Route path="/learning-paths" element={<LearningPaths />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/fields/frontend" element={<Frontend />} />
          <Route path="/fields/backend" element={<Backend />} />
          <Route path="/fields/ai" element={<AI />} />
          <Route path="/fields/cybersecurity" element={<CyberSecurity />} />
          <Route path="/fields/mobile" element={<Mobile />} />
          <Route path="/fields/gamedev" element={<GameDev />} />
          <Route path="/fields/datascience" element={<DataScience />} />
          <Route path="/fields/blockchain" element={<Blockchain />} />
          <Route path="/fields/devops" element={<DevOps />} />
          <Route path="/fields/testing" element={<Testing />} />
          <Route path="/fields/iot" element={<IoT />} />
          <Route path="/fields/uxui" element={<UXUI />} />
          <Route path="/fields/arvr" element={<ARVR />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;