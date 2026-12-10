import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { FALLBACK_IMAGE, formatShortDate } from '../data';

export default function ItemCard({ item }) {
  return (
    <Link to={`/item/${item.id}`} className="item-card">
      <div className="item-photo">
        <img
          src={item.image || FALLBACK_IMAGE}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <span className={`status-pill ${item.type.toLowerCase()}`}>{item.type}</span>
      </div>

      <div className="item-card-body">
        <div className="item-category">{item.category}</div>
        <h3>{item.name}</h3>
        <div className="item-meta">
          <span>
            <MapPin size={14} />
            {item.location}
          </span>
          <span>
            <CalendarDays size={14} />
            {formatShortDate(item.date)}
          </span>
        </div>

        <div className="item-card-footer">
          <span>View Details</span>
          <ArrowUpRight size={15} />
        </div>
      </div>
    </Link>
  );
}
