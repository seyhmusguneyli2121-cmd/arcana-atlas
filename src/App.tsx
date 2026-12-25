import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Daily from './pages/Daily';
import Spreads from './pages/Spreads';
import SpreadRun from './pages/SpreadRun';
import Encyclopedia from './pages/Encyclopedia';
import CardDetail from './pages/CardDetail';
import Learn from './pages/Learn';
import Tests from './pages/Tests';
import Journal from './pages/Journal';
import Favorites from './pages/Favorites';
import Settings from './pages/Settings';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/daily" element={<Daily />} />
          <Route path="/spreads" element={<Spreads />} />
          <Route path="/spreads/:id" element={<SpreadRun />} />
          <Route path="/cards" element={<Encyclopedia />} />
          <Route path="/cards/:id" element={<CardDetail />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}