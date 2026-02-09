import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import LocationList from './components/LocationList';
import AddLocation from './components/AddLocation';
import EditLocation from './components/EditLocation';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">RestoAM Locations</Link>
            <div className="navbar-nav">
              <Link className="nav-link" to="/">Locations</Link>
              <Link className="nav-link" to="/add">Add Location</Link>
              <a className="nav-link" href={import.meta.env.VITE_ASSET_APP_URL || 'http://localhost:5173'} target="_blank" rel="noreferrer">Assets</a>
            </div>
          </div>
        </nav>

        <main className="container py-4">
          <Routes>
            <Route path="/" element={<LocationList />} />
            <Route path="/add" element={<AddLocation />} />
            <Route path="/edit/:id" element={<EditLocation />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
