import React, { useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { Footer, Header } from './components/Layout';
import { initialClaims, initialItems } from './data';
import Admin from './pages/Admin';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Home from './pages/Home';
import ItemDetail from './pages/ItemDetail';
import Login from './pages/Login';
import Report from './pages/Report';

export default function App() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState(initialItems);
  const [claims, setClaims] = useState(initialClaims);

  const addItem = (item) => {
    const nextId = Math.max(0, ...items.map((x) => x.id)) + 1;
    setItems((prev) => [{ ...item, id: nextId }, ...prev]);
    return nextId;
  };

  const updateItemStatus = (id, status) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status, isNew: false } : item))
    );
  };

  const addClaim = (claimInput) => {
    const nextClaimId = Math.max(100, ...claims.map((c) => c.id)) + 1;
    setClaims((prev) => [
      {
        ...claimInput,
        id: nextClaimId,
        date: new Date().toISOString().slice(0, 10),
        status: 'Pending'
      },
      ...prev
    ]);
  };

  const updateClaimStatus = (claimId, status, itemId) => {
    setClaims((prev) =>
      prev.map((claim) => (claim.id === claimId ? { ...claim, status } : claim))
    );
    if (status === 'Approved' && itemId) {
      updateItemStatus(itemId, 'Claimed');
    }
  };

  return (
    <>
      <Header user={user} onLogout={() => setUser(null)} />
      <Routes>
        <Route
          path="/"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : user.role === 'admin' ? (
              <Navigate to="/admin" replace />
            ) : (
              <Home user={user} items={items} />
            )
          }
        />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to={user.role === 'admin' ? '/admin' : '/'} replace />
            ) : (
              <Login onLogin={setUser} />
            )
          }
        />
        <Route
          path="/report"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : (
              <Report user={user} addItem={addItem} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : (
              <Dashboard user={user} items={items} />
            )
          }
        />
        <Route
          path="/explore"
          element={!user ? <Navigate to="/login" replace /> : <Explore items={items} />}
        />
        <Route
          path="/item/:id"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : (
              <ItemDetail
                user={user}
                items={items}
                onClaim={addClaim}
                onUpdateItemStatus={updateItemStatus}
              />
            )
          }
        />
        <Route
          path="/admin"
          element={
            <Admin
              user={user}
              items={items}
              claims={claims}
              onUpdateItemStatus={updateItemStatus}
              onUpdateClaimStatus={updateClaimStatus}
            />
          }
        />
        <Route
          path="*"
          element={
            <main className="main-content">
              <div className="page-wrap">
                <div className="simple-box">
                  <h1 className="page-title" style={{ fontSize: 22 }}>
                    Page not found
                  </h1>
                  <p className="page-subtitle">The page you requested does not exist.</p>
                  <Link className="btn-simple btn-forest" to="/">
                    Return Home
                  </Link>
                </div>
              </div>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
