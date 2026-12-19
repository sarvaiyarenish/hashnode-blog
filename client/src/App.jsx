import { Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Feed from './pages/Feed';
import PostDetail from './pages/PostDetail';
import TagPage from './pages/TagPage';
import Tags from './pages/Tags';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/tag/:slug" element={<TagPage />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Phase 4 adds: /dashboard, /editor/new, /editor/:id, /profile/:id, /settings */}
          <Route path="*" element={<div className="center-message">Page not found.</div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}