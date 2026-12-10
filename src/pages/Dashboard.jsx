import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../data';

export default function Dashboard({ user, items }) {
  const myReports = items.filter((item) =>
    user?.email ? item.reporterEmail === user.email || item.reporter === user.name : false
  );

  return (
    <main className="main-content">
      <div className="page-wrap">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 20
          }}
        >
          <div>
            <h1 className="page-title">My Reports</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>
              View your submitted lost and found item reports and track their current status.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link to="/report?type=Lost" className="btn-simple btn-forest btn-sm-simple">
              + Report Lost
            </Link>
            <Link to="/report?type=Found" className="btn-simple btn-outline btn-sm-simple">
              + Report Found
            </Link>
          </div>
        </div>

        <div className="simple-box">
          {myReports.length > 0 ? (
            <div className="table-responsive">
              <table className="simple-table">
                <thead>
                  <tr>
                    <th>Item Name</th>
                    <th>Lost or Found</th>
                    <th>Date</th>
                    <th>Current Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {myReports.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight: 600 }}>{item.name}</td>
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
                      <td>
                        <Link to={`/item/${item.id}`} className="btn-simple btn-outline btn-sm-simple">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
                You have not submitted any reports yet.
              </p>
              <Link to="/report?type=Lost" className="btn-simple btn-forest">
                Report an Item
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
