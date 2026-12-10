export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80';

// Sample data used until backend API integration is connected.
export const initialItems = [
  {
    id: 1,
    name: 'Stainless steel bottle',
    category: 'Accessories',
    color: 'Sage green',
    location: 'Central Library',
    date: '2026-12-08',
    type: 'Found',
    status: 'Active',
    isNew: true,
    reporter: 'Ananya Sharma',
    reporterEmail: 'ananya.s@college.edu',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
    description: 'A sage green insulated bottle left on a reading desk on the second floor.'
  },
  {
    id: 2,
    name: 'Wireless headphones',
    category: 'Electronics',
    color: 'Black',
    location: 'Computer Lab 2',
    date: '2026-12-07',
    type: 'Lost',
    status: 'Active',
    isNew: true,
    reporter: 'Rohan Mehta',
    reporterEmail: 'student@college.edu',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    description: 'Black over-ear wireless headphones in a soft carrying pouch.'
  },
  {
    id: 3,
    name: 'Blue notebook',
    category: 'Books & Stationery',
    color: 'Navy blue',
    location: 'Humanities Block',
    date: '2026-11-29',
    type: 'Found',
    status: 'Recovered',
    isNew: false,
    reporter: 'Meera Nair',
    reporterEmail: 'meera.n@college.edu',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85',
    description: 'A blue ruled notebook with a small sticker on the cover.'
  },
  {
    id: 4,
    name: 'Key ring with two keys',
    category: 'Personal Items',
    color: 'Silver',
    location: 'Canteen',
    date: '2026-12-05',
    type: 'Found',
    status: 'Claimed',
    isNew: false,
    reporter: 'Kabir Verma',
    reporterEmail: 'student@college.edu',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85',
    description: 'Two silver keys attached to a simple round key ring.'
  },
  {
    id: 5,
    name: 'Brown wallet',
    category: 'Personal Items',
    color: 'Brown',
    location: 'Sports Ground',
    date: '2026-11-27',
    type: 'Lost',
    status: 'Active',
    isNew: false,
    reporter: 'Arjun Patel',
    reporterEmail: 'arjun.p@college.edu',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85',
    description: 'Slim brown wallet. Please keep identifying details private.'
  }
];

export const initialClaims = [
  {
    id: 101,
    itemId: 4,
    itemName: 'Key ring with two keys',
    claimantName: 'Siddharth Rao',
    claimantEmail: 'siddharth.r@college.edu',
    note: 'One key has a small blue rubber tag.',
    date: '2026-12-06',
    status: 'Pending'
  },
  {
    id: 102,
    itemId: 3,
    itemName: 'Blue notebook',
    claimantName: 'Neha Kulkarni',
    claimantEmail: 'neha.k@college.edu',
    note: 'Contains Economics 201 lecture notes from Nov 24–28.',
    date: '2026-11-30',
    status: 'Approved'
  }
];

export const categories = [
  'Accessories',
  'Electronics',
  'Books & Stationery',
  'Personal Items',
  'Clothing',
  'Other'
];

export const locations = [
  'Central Library',
  'Canteen',
  'Computer Lab 2',
  'Humanities Block',
  'Sports Ground',
  'Design Studio',
  'Main Block'
];

export const itemStatuses = ['Active', 'Claimed', 'Recovered'];

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};
