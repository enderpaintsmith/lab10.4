import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Login from './pages/Login';
import Admin from './pages/Admin';
import './App.css';

function App() {
  return (
    <>
      {/*  Shared navigation across all pages */}
      <Navbar />

      {/* Render components based on the current URL */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/login" element={<Login />} />

          {/* Restrict access to authenticated users */}
          <Route path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
          />

          {/* Fallback for unrecognized URLs */}

          <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
      </main>
    </>
  );
}

export default App;