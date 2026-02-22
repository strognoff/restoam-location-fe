import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import EmptyState from './EmptyState';

const API_BASE = import.meta.env.VITE_LOCATION_API || 'http://localhost:8081/restoam/locations';
const ASSET_APP_URL = import.meta.env.VITE_ASSET_APP_URL || 'http://localhost:5173';

const initialFilters = {
  name: '',
  city: '',
  country: ''
};

function LocationList() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState(initialFilters);

  const fetchLocations = () => {
    setLoading(true);
    axios.get(API_BASE, {
      params: {
        page,
        size,
        sortBy: 'createdDate',
        sortDir: 'desc',
        name: filters.name || undefined,
        city: filters.city || undefined,
        country: filters.country || undefined
      }
    })
      .then(response => {
        setLocations(response.data.content || []);
        setTotalPages(response.data.totalPages || 0);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching locations:', error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchLocations();
  }, [page, size, filters]);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this location?')) return;
    axios.delete(`${API_BASE}/${id}`)
      .then(() => {
        fetchLocations();
      })
      .catch(error => {
        console.error('Error deleting location:', error);
        alert('Failed to delete location.');
      });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
    setPage(0);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setPage(0);
  };

  const hasActiveFilters = () => {
    return filters.name || filters.city || filters.country;
  };

  return (
    <div>
      <div className="form-section mb-4">
        <h1 className="section-title">Locations</h1>
        <p className="text-muted">Manage your locations and keep addresses up to date.</p>
        <div className="card-header-actions">
          <Link to="/add" className="btn btn-primary">Add Location</Link>
        </div>
      </div>

      <div className="form-section">
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Filter by name"
              value={filters.name}
              onChange={handleFilterChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="city"
              placeholder="Filter by city"
              value={filters.city}
              onChange={handleFilterChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="country"
              placeholder="Filter by country"
              value={filters.country}
              onChange={handleFilterChange}
            />
          </div>
        </div>

        {loading ? (
          <p>Loading locations...</p>
        ) : locations.length === 0 ? (
          <EmptyState 
            hasFilters={hasActiveFilters()}
            onClearFilters={clearFilters}
            entityName="Location"
            createPath="/add"
          />
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Address</th>
                    <th>City</th>
                    <th>Country</th>
                    <th>Created</th>
                    <th>Assets</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {locations.map(location => (
                    <tr key={location.id}>
                      <td>{location.name}</td>
                      <td>
                        {location.addressLine1}
                        {location.addressLine2 ? `, ${location.addressLine2}` : ''}
                        {location.postcode ? `, ${location.postcode}` : ''}
                      </td>
                      <td>{location.city}</td>
                      <td>{location.country}</td>
                      <td>{location.createdDate ? new Date(location.createdDate).toLocaleString() : '-'}</td>
                      <td>
                        <a
                          className="btn btn-sm btn-outline-primary"
                          href={`${ASSET_APP_URL}/assets?location=${encodeURIComponent(location.name)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Assets
                        </a>
                      </td>
                      <td>
                        <Link to={`/edit/${location.id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(location.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <div>
                <button
                  className="btn btn-outline-secondary me-2"
                  onClick={() => setPage(Math.max(page - 1, 0))}
                  disabled={page === 0}
                >
                  Prev
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setPage(Math.min(page + 1, totalPages - 1))}
                  disabled={page >= totalPages - 1 || totalPages === 0}
                >
                  Next
                </button>
              </div>
              <div>
                Page {page + 1} of {totalPages || 1}
              </div>
              <div>
                <select
                  className="form-select"
                  value={size}
                  onChange={(e) => {
                    setSize(Number(e.target.value));
                    setPage(0);
                  }}
                >
                  {[5, 10, 20, 50].map(s => (
                    <option key={s} value={s}>{s} / page</option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default LocationList;
