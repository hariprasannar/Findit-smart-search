import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { formatDate, itemStatuses } from '../data';

export default function Admin({
  user,
  items,
  claims,
  onUpdateItemStatus,
  onUpdateClaimStatus
}) {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard'; // 'dashboard' | 'reports' | 'claims'
  const [filter, setFilter] = useState('All');

  // Role-based guard: Students or unauthenticated users cannot access admin pages
  if (!user || user.role !== 'admin') {
    return (
      <main className="main-content">
        <div className="page-wrap" style={{ maxWidth: 520 }}>
          <div className="simple-box">
            <h1 className="page-title" style={{ fontSize: 22 }}>
              Admin Access Required
            </h1>
            <p className="page-subtitle">
              You must be signed in with an administrator account to view this page.
            </p>
            <Link to="/login" className="btn-simple btn-forest">
              Go to Login
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const totalReports = items.length;
  const newReports = items.filter((item) => item.isNew).length;
  const recoveredItems = items.filter((item) => item.status === 'Recovered').length;

  const filteredItems = items.filter((item) => {
    if (filter === 'Lost') return item.type === 'Lost';
    if (filter === 'Found') return item.type === 'Found';
    if (filter === 'New') return item.isNew;
    if (filter === 'Recovered') return item.status === 'Recovered';
    return true;
  });

  const showReports = activeTab === 'dashboard' || activeTab === 'reports';
  const showClaims = activeTab === 'dashboard' || activeTab === 'claims';

  return (
    <main className="main-content">
      <div className="page-wrap">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">
          Track lost and found reports, identify new records, and manage item recovery.
        </p>

        <section className="summary-strip" aria-label="Admin summary">
          <div className="summary-box">
            <span>Total Reports</span>
            <strong>{totalReports}</strong>
          </div>
          <div className="summary-box">
            <span>New Reports</span>
            <strong>{newReports}</strong>
          </div>
          <div className="summary-box">
            <span>Recovered Items</span>
            <strong>{recoveredItems}</strong>
          </div>
        </section>

        {showReports && (
          <section className="simple-box" style={{ marginBottom: 24 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                flexWrap: 'wrap',
                marginBottom: 14
              }}
            >
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: 'var(--forest)' }}>
                All Item Reports
              </h2>
            </div>

            <div className="filter-bar" role="group" aria-label="Filter reports">
              {['All', 'Lost', 'Found', 'New', 'Recovered'].map((option) => (
                <button
                  key={option}
                  type="button"
                  className={filter === option ? 'filter-pill active' : 'filter-pill'}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>

            {filteredItems.length > 0 ? (
              <div className="table-responsive">
                <table className="simple-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Type</th>
                      <th>Reported By</th>
                      <th>Date</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map((item) => (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 600 }}>
                          {item.name}
                          {item.isNew && <span className="badge-simple badge-new">New</span>}
                        </td>
                        <td>
                          <span className={`badge-simple badge-${item.type.toLowerCase()}`}>
                            {item.type}
                          </span>
                        </td>
                        <td>{item.reporter}</td>
                        <td>{formatDate(item.date)}</td>
                        <td>{item.location}</td>
                        <td>
                          <select
                            aria-label={`Update status for ${item.name}`}
                            className="status-select"
                            value={item.status}
                            onChange={(e) => onUpdateItemStatus(item.id, e.target.value)}
                          >
                            {itemStatuses.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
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
                No item reports match the selected filter.
              </p>
            )}
          </section>
        )}

        {showClaims && (
          <section className="simple-box">
            <h2
              style={{
                fontSize: 18,
                fontWeight: 700,
                margin: '0 0 14px',
                color: 'var(--forest)'
              }}
            >
              Submitted Claims
            </h2>

            {claims.length > 0 ? (
              <div className="table-responsive">
                <table className="simple-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Claimant</th>
                      <th>Verification Note</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {claims.map((claim) => (
                      <tr key={claim.id}>
                        <td style={{ fontWeight: 600 }}>
                          <Link to={`/item/${claim.itemId}`} style={{ color: 'var(--forest)' }}>
                            {claim.itemName}
                          </Link>
                        </td>
                        <td>
                          <div>{claim.claimantName}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            {claim.claimantEmail}
                          </div>
                        </td>
                        <td>{claim.note}</td>
                        <td>{formatDate(claim.date)}</td>
                        <td>
                          <span className={`badge-simple badge-${claim.status.toLowerCase()}`}>
                            {claim.status}
                          </span>
                        </td>
                        <td>
                          {claim.status === 'Pending' ? (
                            <div style={{ display: 'flex', gap: 6 }}>
                              <button
                                type="button"
                                className="btn-simple btn-forest btn-sm-simple"
                                onClick={() => onUpdateClaimStatus(claim.id, 'Approved', claim.itemId)}
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                className="btn-simple btn-terra btn-sm-simple"
                                onClick={() => onUpdateClaimStatus(claim.id, 'Rejected', claim.itemId)}
                              >
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Reviewed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
                No claims submitted yet.
              </p>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
