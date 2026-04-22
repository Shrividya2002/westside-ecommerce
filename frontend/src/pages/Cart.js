import React from 'react';
import { Link } from 'react-router-dom';

export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (cart.length === 0) return (
    <div style={{ textAlign:'center', padding:'100px 20px' }}>
      <h2 style={{ fontSize:'32px', marginBottom:'16px' }}>Your Cart is Empty</h2>
      <Link to="/products">
        <button style={{ background:'#c9a84c', color:'white', border:'none',
                         padding:'12px 32px', cursor:'pointer', fontSize:'14px',
                         letterSpacing:'2px', textTransform:'uppercase' }}>
          Continue Shopping
        </button>
      </Link>
    </div>
  );

  return (
    <div style={{ padding:'40px', maxWidth:'900px', margin:'0 auto' }}>
      <h2 style={{ fontSize:'32px', marginBottom:'32px' }}>Shopping Cart ({cart.length} items)</h2>
      {cart.map(item => (
        <div key={item.id} style={{ display:'flex', gap:'20px', alignItems:'center',
                                     padding:'20px 0', borderBottom:'1px solid #eee' }}>
          <img src={item.image_url} alt={item.name}
               style={{ width:'80px', height:'100px', objectFit:'cover', borderRadius:'4px' }} />
          <div style={{ flex:1 }}>
            <h3 style={{ marginBottom:'4px' }}>{item.name}</h3>
            <p style={{ color:'#888', fontSize:'13px' }}>{item.category} — {item.subcategory}</p>
            <p style={{ color:'#c9a84c', marginTop:'4px' }}>Qty: {item.qty}</p>
          </div>
          <div style={{ textAlign:'right' }}>
            <p style={{ fontWeight:'700', fontSize:'18px' }}>₹{(item.price * item.qty).toFixed(2)}</p>
            <button onClick={() => removeFromCart(item.id)}
              style={{ background:'none', border:'none', color:'#e74c3c',
                        cursor:'pointer', fontSize:'12px', marginTop:'8px', textDecoration:'underline' }}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <div style={{ marginTop:'32px', textAlign:'right' }}>
        <p style={{ fontSize:'22px', fontWeight:'700', marginBottom:'20px' }}>Total: ₹{total.toFixed(2)}</p>
        <Link to="/checkout">
          <button style={{ background:'#c9a84c', color:'white', border:'none',
                           padding:'14px 40px', cursor:'pointer', fontSize:'14px',
                           letterSpacing:'2px', textTransform:'uppercase' }}>
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </div>
  );
}