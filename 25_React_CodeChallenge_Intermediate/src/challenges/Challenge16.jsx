import { useMemo, useState } from 'react';

const products = [
  { id: 1, name: 'Apple', category: 'Fruit', price: 3 },
  { id: 2, name: 'Banana', category: 'Fruit', price: 2 },
  { id: 3, name: 'Carrot', category: 'Vegetable', price: 1 },
  { id: 4, name: 'Tomato', category: 'Vegetable', price: 4 }
];

export default function Challenge16() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('asc');

  const result = useMemo(() => {
    return products
      .filter((item) => category === 'All' || item.category === category)
      .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => (sortBy === 'asc' ? a.price - b.price : b.price - a.price));
  }, [category, search, sortBy]);

  return (
    <div className="solution-box">
      <div className="row">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Fruit</option>
          <option>Vegetable</option>
        </select>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="asc">Price Asc</option>
          <option value="desc">Price Desc</option>
        </select>
      </div>
      {result.map((item) => (
        <div key={item.id}>{item.name} - ${item.price}</div>
      ))}
    </div>
  );
}
