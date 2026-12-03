import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTopOnNavigate from './components/ScrollToTopOnNavigate';
import Home from './pages/Home';
import Cortex from './pages/Cortex';
import LogicCV from './pages/LogicCV';
import ChronosSteel from './pages/ChronosSteel';
import Gradex from './pages/Gradex';
import NotFound from './pages/NotFound';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnNavigate />
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/cortex" element={<Cortex />} />
          <Route path="/work/logiccv" element={<LogicCV />} />
          <Route path="/work/chronos-steel" element={<ChronosSteel />} />
          <Route path="/work/gradex" element={<Gradex />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
