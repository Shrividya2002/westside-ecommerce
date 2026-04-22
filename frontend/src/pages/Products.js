import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

export default function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('All');
  const [added, setAdded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    if (cat) setFilter(cat);
    const url = cat
      ? `http://localhost:5000/api/products?category=${cat}`
      : 'http://localhost:5000/api/products';
    axios.get(url).then(r => setProducts(r.data)).catch(console.error);
  }, [location.search]);

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(p.id);
    setTimeout(() => setAdded(null), 1500);
  };

  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div style={{ padding:'40px' }}>
      <h2 style={{ fontSize:'32px', marginBottom:'8px' }}>
        {filter === 'All' ? 'All Products' : `${filter}'s Collection`}
      </h2>
      <p style={{ color:'#888', marginBottom:'32px' }}>{filtered.length} products</p>
      <div style={{ display:'flex', gap:'12px', marginBottom:'36px', flexWrap:'wrap' }}>
        {['All','Men','Women','Kids'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding:'8px 20px', border:'2px solid #0a0a0a',
                     background: filter===f?'#0a0a0a':'transparent',
                     color: filter===f?'white':'#0a0a0a', cursor:'pointer',
                     letterSpacing:'1px', fontSize:'12px', textTransform:'uppercase' }}>
            {f}
          </button>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:'28px' }}>
        {filtered.map(p => (
          <div key={p.id}
               style={{ background:'white', borderRadius:'4px', overflow:'hidden',
                        boxShadow:'0 2px 12px rgba(0,0,0,0.08)', transition:'transform 0.3s,box-shadow 0.3s' }}
               onMouseEnter={e => { e.currentTarget.style.transform='translateY(-6px)';
                                     e.currentTarget.style.boxShadow='0 12px 32px rgba(0,0,0,0.15)'; }}
               onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)';
                                     e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.08)'; }}>
            <div style={{ overflow:'hidden', height:'280px' }}>
              <img src={p.image_url} alt={p.name}
                   style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.4s' }}
                   onMouseEnter={e => e.target.style.transform='scale(1.06)'}
                   onMouseLeave={e => e.target.style.transform='scale(1)'} />
            </div>
            <div style={{ padding:'16px' }}>
              <p style={{ color:'#c9a84c', fontSize:'11px', letterSpacing:'2px',
                          textTransform:'uppercase', marginBottom:'4px' }}>{p.subcategory}</p>
              <h3 style={{ fontSize:'17px', marginBottom:'6px' }}>{p.name}</h3>
              <p style={{ color:'#888', fontSize:'13px', marginBottom:'12px' }}>{p.description}</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontWeight:'700', fontSize:'18px' }}>₹{p.price}</span>
                <button onClick={() => handleAdd(p)}
                  style={{ background: added===p.id?'#28a745':'#0a0a0a', color:'white',
                            border:'none', padding:'8px 16px', cursor:'pointer',
                            fontSize:'12px', letterSpacing:'1px', textTransform:'uppercase',
                            transition:'background 0.3s' }}>
                  {added===p.id ? '✓ Added!' : '+ Cart'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}