import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, FALLBACK_IMAGE, locations } from '../data';

export default function Report({ user, addItem }) {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') === 'Found' ? 'Found' : 'Lost';

  const [type, setType] = useState(initialType);
  const [form, setForm] = useState({
    name: '',
    category: categories[0],
    description: '',
    color: '',
    location: '',
    date: new Date().toISOString().slice(0, 10)
  });
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const paramType = searchParams.get('type');
    if (paramType === 'Found' || paramType === 'Lost') {
      setType(paramType);
    }
  }, [searchParams]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.location || !form.date) {
      setError('Please fill in Item Name, Description, Location, and Date.');
      return;
    }

    addItem({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      color: form.color.trim(),
      type,
      status: 'Active',
      isNew: true,
      reporter: user?.name || 'Student',
      reporterEmail: user?.email || 'student@college.edu',
      image: image || FALLBACK_IMAGE
    });
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: '',
      category: categories[0],
      description: '',
      color: '',
      location: '',
      date: new Date().toISOString().slice(0, 10)
    });
    setImage('');
    setSubmitted(false);
    setError('');
  };

  if (submitted) {
    return (
      <main className="main-content">
        <div className="page-wrap" style={{ maxWidth: 640 }}>
          <div className="simple-box">
            <div className="alert-box alert-success" style={{ marginBottom: 18 }}>
              <strong>Report submitted successfully.</strong> Your {type.toLowerCase()} item report for{' '}
              <strong>{form.name}</strong> has been recorded.
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/dashboard" className="btn-simple btn-forest">
                View My Reports
              </Link>
              <button type="button" className="btn-simple btn-outline" onClick={resetForm}>
                Submit Another Report
              </button>
              <Link to="/" className="btn-simple btn-outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="main-content">
      <div className="page-wrap" style={{ maxWidth: 720 }}>
        <h1 className="page-title">
          {type === 'Lost' ? 'Report Lost Item' : 'Report Found Item'}
        </h1>
        <p className="page-subtitle">
          Fill in the item details below and submit your report.
        </p>

        <div className="simple-box">
          <div className="tab-row" style={{ maxWidth: 320, marginBottom: 20 }}>
            <button
              type="button"
              className={type === 'Lost' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setType('Lost')}
            >
              Lost Item
            </button>
            <button
              type="button"
              className={type === 'Found' ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setType('Found')}
            >
              Found Item
            </button>
          </div>

          {error && <div className="alert-box alert-error">{error}</div>}

          <form className="form-two-col" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="item-name">Item Name *</label>
              <input
                id="item-name"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g. Black wireless headphones"
              />
            </div>

            <div className="form-field">
              <label htmlFor="item-category">Category *</label>
              <select
                id="item-category"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="item-color">Color</label>
              <input
                id="item-color"
                value={form.color}
                onChange={(e) => updateField('color', e.target.value)}
                placeholder="e.g. Navy blue"
              />
            </div>

            <div className="form-field">
              <label htmlFor="item-location">
                {type === 'Lost' ? 'Last Seen Location *' : 'Found Location *'}
              </label>
              <select
                id="item-location"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
              >
                <option value="">Select a campus location</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="item-date">
                {type === 'Lost' ? 'Date Lost *' : 'Date Found *'}
              </label>
              <input
                id="item-date"
                type="date"
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="item-image">Upload Image (optional)</label>
              <input
                id="item-image"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setImage(URL.createObjectURL(file));
                }}
              />
              {image && (
                <img src={image} alt="Item preview" className="upload-preview-img" />
              )}
            </div>

            <div className="form-field full">
              <label htmlFor="item-description">Description *</label>
              <textarea
                id="item-description"
                rows={4}
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Provide helpful details to identify the item..."
              />
            </div>

            <div className="form-field full" style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
              <button type="submit" className="btn-simple btn-forest">
                Submit Report
              </button>
              <Link to="/" className="btn-simple btn-outline">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
