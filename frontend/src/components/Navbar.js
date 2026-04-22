import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ cartCount }) {
  return (
    <nav style={{ background:'#0a0a0a', padding:'0 40px', display:'flex',
                  justifyContent:'space-between', alignItems:'center',
                  height:'70px', position:'sticky', top:0, zIndex:999 }}>
      <Link to="/" style={{ color:'#c9a84c', fontFamily:'Playfair Display,serif',
                             fontSize:'26px', textDecoration:'none', letterSpacing:'4px' }}>
        WESTSIDE
      </Link>
      <ul style={{ display:'flex', gap:'30px', listStyle:'none' }}>
        {[['Home','/'],['Shop','/products'],['Men','/products?cat=Men'],
          ['Women','/products?cat=Women'],['Kids','/products?cat=Kids']].map(([label,path]) => (
          <li key={label}>
            <Link to={path} style={{ color:'white', textDecoration:'none',
                                      fontSize:'13px', letterSpacing:'2px',
                                      textTransform:'uppercase' }}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/cart" style={{ background:'#c9a84c', color:'white', padding:'8px 20px',
                                 textDecoration:'none', fontSize:'13px', letterSpacing:'1px' }}>
        🛒 Cart ({cartCount})
      </Link>
    </nav>
  );
}           