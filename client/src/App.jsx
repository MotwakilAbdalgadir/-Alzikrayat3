import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Gallery from './pages/Gallery.jsx';
import PhotoDetail from './pages/PhotoDetail.jsx';
import LoginRegister from './pages/LoginRegister.jsx';
import AddPhoto from './pages/AddPhoto.jsx';
import { useAuth } from './context/AuthContext.jsx';

// Guards views that require a logged-in user
function RequireLogin({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/photos/:id" element={<PhotoDetail />} />
          <Route
            path="/add"
            element={
              <RequireLogin>
                <AddPhoto />
              </RequireLogin>
            }
          />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="*" element={<p className="state-msg">Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
