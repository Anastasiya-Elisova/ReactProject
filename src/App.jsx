import { Routes, Route } from 'react-router-dom';
import { Header } from './components/header/Header';
import { Footer } from './components/footer/Footer';
import { AsteroidsPage } from './pages/AsteroidsPage';
import { DestroyPage } from './pages/DestroyPage';
import { AsteroidDetailPage } from './pages/AsteroidDetailPage';
import './App.css';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<AsteroidsPage />} />
        <Route path="/destroy" element={<DestroyPage />} />
        <Route path="/asteroid/:id" element={<AsteroidDetailPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;