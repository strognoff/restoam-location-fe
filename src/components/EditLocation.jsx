import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import CopyIdField from './CopyIdField';

const API_BASE = import.meta.env.VITE_LOCATION_API || 'http://localhost:8081/restoam/locations';
const ASSET_APP_URL = import.meta.env.VITE_ASSET_APP_URL || 'http://localhost:5173';

const emptyLocation = {
  name: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postcode: '',
  country: '',
  notes: ''
};

function EditLocation() {
  const { id } = useParams();
  const [location, setLocation] = useState(emptyLocation);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API_BASE}/${id}`)
      .then(response => {
        setLocation(response.data || emptyLocation);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching location:', error);
        alert('Failed to load location.');
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocation({ ...location, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    axios.put(`${API_BASE}/${id}`, location)
      .then(() => {
        navigate('/');
      })
      .catch(error => {
        console.error('Error updating location:', error);
        alert('Failed to update location.');
      })
      .finally(() => setSaving(false));
  };

  if (loading) {
    return <p>Loading location...</p>;
  }

  return (
    <div className="form-section">
      <h2 className="section-title">Edit Location</h2>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <CopyIdField id={id} label="Location ID" />
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={location.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">City</label>
            <input
              type="text"
              className="form-control"
              name="city"
              value={location.city}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Address Line 1</label>
            <input
              type="text"
              className="form-control"
              name="addressLine1"
              value={location.addressLine1}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Address Line 2</label>
            <input
              type="text"
              className="form-control"
              name="addressLine2"
              value={location.addressLine2}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">State</label>
            <input
              type="text"
              className="form-control"
              name="state"
              value={location.state}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Postcode</label>
            <input
              type="text"
              className="form-control"
              name="postcode"
              value={location.postcode}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Country</label>
            <input
              type="text"
              className="form-control"
              name="country"
              value={location.country}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12">
            <label className="form-label">Notes</label>
            <textarea
              className="form-control"
              name="notes"
              value={location.notes || ''}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        {/* Quick Actions - Cross-linking */}
        <div className="mt-4 p-3 bg-light rounded">
          <h6 className="mb-2">Quick Actions</h6>
          <a
            href={`${ASSET_APP_URL}?location=${encodeURIComponent(location.name)}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-primary btn-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" className="me-1">
              <path d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
              <path d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
            </svg>
            View Assets at this Location
          </a>
        </div>

        <div className="mt-4 d-flex gap-2">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default EditLocation;
