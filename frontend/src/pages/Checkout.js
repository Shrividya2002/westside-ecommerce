import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Checkout({ cart, clearCart }) {
  const [form, setForm] = useState({ name:'', email:'', address:'' });
  const [success, setSuccess] = useState(false);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.address) { alert('Please fill all fields'); return; }
    try {
      await axios.post('http://localhost:5000/api/orders', { ...form, total });
      setSuccess(true);
      clearCart();
    } catch { alert('Error placing order. Is Flask running?'); }
  };

  if (success) return (
    <div style={{ textAlign:'center', padding:'100px 20px' }}>
      <div style={{ fontSize:'60px', marginBottom:'20px' }}>🎉</div>
      <h2 style={{ fontSize:'36px', marginBottom:'12px' }}>Order Placed Successfully!</h2>
      <p style={{ color:'#888', fontSize:'16px' }}>Thank you for shopping at WESTSIDE!</p>
      <Link to="/" style={{ display:'inline-block', marginTop:'24px',
                             background:'#0a0a0a', color:'white', padding:'12px 32px',
                             textDecoration:'none', letterSpacing:'2px', fontSize:'13px',
                             textTransform:'uppercase' }}>
        Back to Home
      </Link>
    </div>
  );

  const inp = { width:'100%', padding:'12px 16px', border:'1px solid #ddd',
                fontSize:'15px', outline:'none', marginBottom:'16px',
                fontFamily:'Lato,sans-serif', borderRadius:'2px' };

  return (
    <div style={{ padding:'40px', maxWidth:'600px', margin:'0 auto' }}>
      <h2 style={{ fontSize:'32px', marginBottom:'32px' }}>Checkout</h2>
      <div style={{ background:'white', padding:'20px', marginBottom:'28px',
                    borderRadius:'4px', boxShadow:'0 2px 12px rgba(0,0,0,0.08)' }}>
        <h3 style={{ marginBottom:'12px' }}>Order Summary</h3>
        {cart.map(i => (
          <div key={i.id} style={{ display:'flex', justifyContent:'space-between',
                                    padding:'8px 0', borderBottom:'1px solid #f0f0f0' }}>
            <span>{i.name} × {i.qty}</span>
            <span>₹{(i.price * i.qty).toFixed(2)}</span>
          </div>
        ))}
        <div style={{ display:'flex', justifyContent:'space-between',
                       marginTop:'16px', fontWeight:'700', fontSize:'18px' }}>
          <span>Total</span><span>₹{total.toFixed(2)}</span>
        </div>
      </div>
      <input style={inp} placeholder="Full Name" value={form.name}
             onChange={e => setForm({...form, name:e.target.value})} />
      <input style={inp} placeholder="Email Address" value={form.email}
             onChange={e => setForm({...form, email:e.target.value})} />
      <textarea style={{...inp, height:'100px', resize:'none'}}
             placeholder="Delivery Address" value={form.address}
             onChange={e => setForm({...form, address:e.target.value})} />
      <button onClick={handleSubmit}
        style={{ width:'100%', background:'#0a0a0a', color:'white', border:'none',
                 padding:'16px', fontSize:'14px', letterSpacing:'3px',
                 textTransform:'uppercase', cursor:'pointer' }}
        onMouseEnter={e => e.target.style.background='#c9a84c'}
        onMouseLeave={e => e.target.style.background='#0a0a0a'}>
        Place Order
      </button>
    </div>
  );
}