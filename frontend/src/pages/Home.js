    import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const categories = [
    { name: "Men's Fashion", img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500', cat: 'Men' },
    { name: "Women's Fashion", img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500', cat: 'Women' },
    { name: "Kids Collection", img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf8?w=500', cat: 'Kids' },
  ];
  return (
    <div>
      <div style={{ background:'#0a0a0a', color:'white', textAlign:'center', padding:'100px 20px' }}>
        <p style={{ color:'#c9a84c', letterSpacing:'6px', fontSize:'12px', textTransform:'uppercase', marginBottom:'16px' }}>
          New Season Arrivals
        </p>
        <h1 style={{ fontSize:'clamp(40px,6vw,80px)', lineHeight:1.1, marginBottom:'24px' }}>
          Style That Speaks<br/>For Itself
        </h1>
        <p style={{ color:'#aaa', marginBottom:'36px' }}>Discover curated fashion for Men, Women & Kids</p>
        <Link to="/products">
          <button style={{ background:'#c9a84c', color:'white', border:'none',
                           padding:'14px 40px', fontSize:'14px', letterSpacing:'2px',
                           textTransform:'uppercase', cursor:'pointer' }}>
            Shop Now
          </button>
        </Link>
      </div>
      <div style={{ padding:'60px 40px' }}>
        <h2 style={{ textAlign:'center', fontSize:'32px', marginBottom:'40px' }}>Shop by Category</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'24px' }}>
          {categories.map(c => (
            <Link to={`/products?cat=${c.cat}`} key={c.cat} style={{ textDecoration:'none' }}>
              <div style={{ position:'relative', overflow:'hidden', borderRadius:'4px', aspectRatio:'3/4', cursor:'pointer' }}
                   onMouseEnter={e => e.currentTarget.querySelector('img').style.transform='scale(1.08)'}
                   onMouseLeave={e => e.currentTarget.querySelector('img').style.transform='scale(1)'}>
                <img src={c.img} alt={c.name}
                     style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s' }} />
                <div style={{ position:'absolute', bottom:0, left:0, right:0,
                              background:'linear-gradient(transparent,rgba(0,0,0,0.75))',
                              padding:'30px 20px', color:'white' }}>
                  <h3 style={{ fontSize:'22px' }}>{c.name}</h3>
                  <p style={{ color:'#c9a84c', fontSize:'12px', letterSpacing:'2px',
                               textTransform:'uppercase', marginTop:'6px' }}>Explore →</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <footer style={{ background:'#0a0a0a', color:'#888', textAlign:'center',
                       padding:'30px', fontSize:'13px', letterSpacing:'1px' }}>
        © 2025 WESTSIDE — Premium Fashion Store
      </footer>
    </div>
  );
}