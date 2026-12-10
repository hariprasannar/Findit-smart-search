import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FALLBACK_IMAGE, formatDate, itemStatuses } from '../data';

export default function ItemDetail({ user, items, onClaim, onUpdateItemStatus }) {
  const { id } = useParams();
  const item = items.find((x) => x.id === Number(id));

  const [claimNote, setClaimNote] = useState('');
  const [claimError, setClaimError] = useState('');
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  if (!item) {
    return (
      <main className="main-content">
        <div className="page-wrap">
          <div className="simple-box">
            <h1 className="page-title" style={{ fontSize: 22 }}>
              Item not found
            </h1>
            <p className="page-subtitle">This report may have been removed.</p>
            <Link to={user?.role === 'admin' ? '/admin' : '/'} className="btn-simple btn-forest">
              Back
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handleClaim = (e) => {
    e.preventDefault();
    if (!claimNote.trim()) {
      setClaimError('Please enter a brief identifying detail to verify ownership.');
      return;
    }
    setClaimError('');
    onClaim({
      itemId: item.id,
      itemName: item.name,
      claimantName: user?.name || 'Student',
      claimantEmail: user?.email || 'student@college.edu',
      note: claimNote.trim()
    });
    setClaimSubmitted(true);
    setClaimNote('');
  };

  return (
    <main className="main-content">
      <div className="page-wrap">
        <Link
          to={user?.role === 'admin' ? '/admin' : '/dashboard'}
          style={{ display: 'inline-block', marginBottom: 16, fontSize: 13.5, fontWeight: 600, color: 'var(--forest)' }}
        >
          ← Back
        </Link>

        <div className="simple-box">
          <div className="detail-layout">
            <img
              className="detail-img"
              src={item.image || FALLBACK_IMAGE}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />

            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <span className={`badge-simple badge-${item.type.toLowerCase()}`}>{item.type}</span>
                <span className={`badge-simple badge-${item.status.toLowerCase()}`}>{item.status}</span>
                {item.isNew && <span className="badge-simple badge-new">New</span>}
              </div>

              <h1 className="page-title" style={{ fontSize: 26 }}>
                {item.name}
              </h1>
              <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>{item.description}</p>

              <div className="detail-meta-list">
                <div>
                  <small>Category</small>
                  <strong>{item.category}</strong>
                </div>
                <div>
                  <small>Color</small>
                  <strong>{item.color || 'Not specified'}</strong>
                </div>
                <div>
                  <small>Location</small>
                  <strong>{item.location}</strong>
                </div>
                <div>
                  <small>Date</small>
                  <strong>{formatDate(item.date)}</strong>
                </div>
                <div>
                  <small>Reported By</small>
                  <strong>{item.reporter}</strong>
                </div>
              </div>

              {user?.role === 'admin' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
                  <label htmlFor="detail-status-select" style={{ fontSize: 13.5, fontWeight: 600 }}>
                    Update Status:
                  </label>
                  <select
                    id="detail-status-select"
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
                </div>
              )}

              {user?.role === 'student' && item.type === 'Found' && item.status !== 'Recovered' && (
                <div style={{ marginTop: 16 }}>
                  {claimSubmitted ? (
                    <div className="alert-box alert-success">
                      Claim submitted. An administrator will review your verification detail.
                    </div>
                  ) : (
                    <form className="form-stack" onSubmit={handleClaim}>
                      <div className="form-field">
                        <label htmlFor="claim-detail-note">
                          Claim This Item — Enter an identifying detail
                        </label>
                        <textarea
                          id="claim-detail-note"
                          rows={2}
                          value={claimNote}
                          onChange={(e) => setClaimNote(e.target.value)}
                          placeholder="Describe a unique mark or detail to verify ownership..."
                        />
                      </div>
                      {claimError && <div className="alert-box alert-error">{claimError}</div>}
                      <div>
                        <button type="submit" className="btn-simple btn-forest btn-sm-simple">
                          Submit Claim
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
