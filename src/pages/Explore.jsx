import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../data';

export default function Explore({ items }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (type !== 'All' && item.type !== type) return false;
      if (query.trim()) {
        const hay = `${item.name} ${item.category} ${item.color} ${item.location}`.toLowerCase();
        if (!hay.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [items, type, query]);

  return (
    <main className="main-content">
      <div className="page-wrap">
        <h1 className="page-title">Campus Item Reports</h1>
        <p className="page-subtitle">Browse reported lost and found items across campus.</p>

        <div className="simple-box">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              marginBottom: 16
            }}
          >
            <div className="filter-bar" style={{ marginBottom: 0 }}>
              {['All', 'Lost', 'Found'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={type === opt ? 'filter-pill active' : 'filter-pill'}
                  onClick={() => setType(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="form-field" style={{ minWidth: 240 }}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search item, color, or location..."
                aria-label="Search campus items"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="table-responsive">
              <table className="simple-table">
                <thead>
                  <tr>
                    <th>Item Name</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: 600 }}>{item.name}</td>
                      <td>
                        <span className={`badge-simple badge-${item.type.toLowerCase()}`}>
                          {item.type}
                        </span>
                      </td>
                      <td>{item.category}</td>
                      <td>{item.location}</td>
                      <td>{formatDate(item.date)}</td>
                      <td>
                        <span className={`badge-simple badge-${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <Link
                          to={`/item/${item.id}`}
                          className="btn-simple btn-outline btn-sm-simple"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
              No items match your search.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
