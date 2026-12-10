import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatDate } from '../data';

export default function Home({ user, items }) {
  const myReports = items.filter((item) =>
    user?.email ? item.reporterEmail === user.email || item.reporter === user.name : false
  );

  return (
    <main className="main-content">
      <div className="page-wrap">
        <h1 className="page-title">Welcome to FindIt</h1>
        <p className="page-subtitle">
          {user?.name ? `Signed in as ${user.name}. ` : ''}
          Report a lost or found item on campus, or check the status of your reports.
        </p>

        <section className="choice-grid" aria-label="Primary actions">
          <div className="choice-card">
            <div>
              <h2>Report Lost Item</h2>
              <p>Misplaced something on campus? Submit details so finders and staff can help recover it.</p>
            </div>
            <div>
              <Link to="/report?type=Lost" className="btn-simple btn-forest">
                Report Lost Item <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="choice-card">
            <div>
              <h2>Report Found Item</h2>
              <p>Found someone’s belonging? Log where and when you found it to help reunite it.</p>
            </div>
            <div>
              <Link to="/report?type=Found" className="btn-simple btn-outline">
                Report Found Item <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="simple-box" aria-label="My Reports preview">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
              gap: 12,
              flexWrap: 'wrap'
            }}
          >
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: 'var(--forest)' }}>
              My Reports
            </h2>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/explore" style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Browse all campus items
              </Link>
              <Link to="/dashboard" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--forest)' }}>
                View all →
              </Link>
            </div>
          </div>

          {myReports.length > 0 ? (
            <div className="table-responsive">
              <table className="simple-table">
                <thead>
                  <tr>
                    <th>Item Name</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myReports.slice(0, 4).map((item) => (
                    <tr key={item.id}>
                      <td>
                        <Link to={`/item/${item.id}`} style={{ fontWeight: 600, color: 'var(--forest)' }}>
                          {item.name}
                        </Link>
                      </td>
                      <td>
                        <span className={`badge-simple badge-${item.type.toLowerCase()}`}>
                          {item.type}
                        </span>
                      </td>
                      <td>{formatDate(item.date)}</td>
                      <td>
                        <span className={`badge-simple badge-${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
              You haven’t submitted any reports yet. Use one of the options above to report an item.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
