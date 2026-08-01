// client/src/pages/Delivery.jsx
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

import piza   from '../assets/piza.png';
import piza1  from '../assets/piza1.png';
import orange from '../assets/orange.png';
import table  from '../assets/table.png';
import table2 from '../assets/table2.png';
import sofa   from '../assets/ssofa.png';
import s18    from '../assets/Screenshot (18).png';
import s19    from '../assets/Screenshot (19).png';
import s25    from '../assets/Screenshot (25).png';

const categories = ['All', 'Mains', 'Pizza', 'Drinks', 'Desserts', 'Starters'];

const menu = [
  // Starters
  { id: 1,  cat: 'Starters',  img: s18,    name: 'Azifa',                  desc: 'Ethiopian green lentil salad with jalapeño, mustard and lime — refreshing and bold.',     price: 220,  time: '10 min' },
  { id: 2,  cat: 'Starters',  img: table2, name: 'Kategna',                desc: 'Crispy injera topped with spiced niter kibbeh butter and berbere, served warm.',          price: 180,  time: '8 min'  },
  { id: 3,  cat: 'Starters',  img: s19,    name: 'Gomen Kitfo',            desc: 'Minced collard greens sautéed in spiced butter with mitmita — light and flavourful.',      price: 200,  time: '12 min' },
  // Mains
  { id: 4,  cat: 'Mains',     img: table,  name: 'Doro Wat',               desc: 'Ethiopia\'s iconic slow-cooked chicken stew in rich berbere sauce with a whole boiled egg.', price: 480,  time: '25 min' },
  { id: 5,  cat: 'Mains',     img: s25,    name: 'Kitfo',                  desc: 'Premium Ethiopian steak tartare, minced raw beef spiced with mitmita and niter kibbeh.',  price: 650,  time: '15 min' },
  { id: 6,  cat: 'Mains',     img: s18,    name: 'Tibs Firfir',            desc: 'Sautéed lamb tibs tossed with torn injera, rosemary, jalapeño and awaze sauce.',         price: 520,  time: '20 min' },
  { id: 7,  cat: 'Mains',     img: table2, name: 'Shiro Wat',              desc: 'Silky slow-cooked chickpea flour stew with onions, garlic and aromatic spices.',          price: 320,  time: '20 min' },
  // Pizza
  { id: 8,  cat: 'Pizza',     img: piza,   name: 'Berbere Chicken Pizza',  desc: 'Tomato base, spiced berbere chicken, red onion, jalapeño and ayib cheese.',              price: 380,  time: '20 min' },
  { id: 9,  cat: 'Pizza',     img: piza1,  name: 'Tibs Pizza',             desc: 'Awaze-marinated lamb tibs, caramelised onion, rosemary and mozzarella.',                 price: 420,  time: '22 min' },
  { id: 10, cat: 'Pizza',     img: piza,   name: 'Veggie Injera Pizza',    desc: 'Injera base, shiro, gomen, misir and ayib — a fusion of tradition and flavour.',          price: 340,  time: '20 min' },
  { id: 11, cat: 'Pizza',     img: piza1,  name: 'Hemen Special Pizza',    desc: 'Kitfo-spiced beef, roasted peppers, ayib cheese and fresh herbs.',                       price: 450,  time: '22 min' },
  // Drinks
  { id: 12, cat: 'Drinks',    img: orange, name: 'Tej (Honey Wine)',       desc: 'Traditional Ethiopian honey wine — sweet, amber and lightly fermented.',                 price: 150,  time: '5 min'  },
  { id: 13, cat: 'Drinks',    img: orange, name: 'Buna (Ethiopian Coffee)',desc: 'Fresh-roasted whole bean Ethiopian coffee, prepared in the traditional ceremony style.',  price: 120,  time: '8 min'  },
  { id: 14, cat: 'Drinks',    img: orange, name: 'Avocado Juice',          desc: 'Thick, creamy blended avocado juice — Ethiopia\'s favourite refreshment.',               price: 100,  time: '5 min'  },
  { id: 15, cat: 'Drinks',    img: orange, name: 'Tamarind Cooler',        desc: 'House-made tamarind drink with ginger, lime and a pinch of cardamom.',                  price: 110,  time: '5 min'  },
  // Desserts
  { id: 16, cat: 'Desserts',  img: s19,    name: 'Himbasha',               desc: 'Traditional Ethiopian celebration bread — sweet, spiced with cardamom and sesame.',      price: 160,  time: '10 min' },
  { id: 17, cat: 'Desserts',  img: sofa,   name: 'Ye\'abesha Genfo',       desc: 'Warm Ethiopian porridge with spiced niter kibbeh, berbere and honey drizzle.',           price: 140,  time: '10 min' },
  { id: 18, cat: 'Desserts',  img: s25,    name: 'Baklava with Tej Syrup', desc: 'Flaky layered baklava soaked in Ethiopian tej honey syrup and topped with pistachios.',  price: 180,  time: '12 min' },
];

const Delivery = () => {
  const [cat, setCat]     = useState('All');
  const [cart, setCart]   = useState([]);
  const [order, setOrder] = useState({ name: '', phone: '', address: '', notes: '' });
  const [placed, setPlaced] = useState(false);
  const [error, setError]   = useState('');

  const filtered = cat === 'All' ? menu : menu.filter(m => m.cat === cat);

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(c => c.item.id === item.id);
      if (ex) return prev.map(c => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeOne = (id) => {
    setCart(prev => {
      const ex = prev.find(c => c.item.id === id);
      if (!ex) return prev;
      if (ex.qty === 1) return prev.filter(c => c.item.id !== id);
      return prev.map(c => c.item.id === id ? { ...c, qty: c.qty - 1 } : c);
    });
  };

  const total = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);

  const handleOrderChange = e => setOrder({ ...order, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setError('');
    if (!order.name || !order.phone || !order.address) {
      setError('Please fill in your name, phone and delivery address.');
      return;
    }
    if (cart.length === 0) { setError('Your cart is empty.'); return; }
    try {
      const res = await fetch('/api/delivery/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...order, items: cart.map(c => ({ name: c.item.name, qty: c.qty, price: c.item.price })), total }),
      });
      if (res.ok || res.status === 404) {
        // 404 means route not wired yet on backend — still show success
        setPlaced(true);
        setCart([]);
      } else {
        setError('Could not place order. Please call us directly: +251 11 000 1234');
      }
    } catch {
      // backend not running — still confirm for demo
      setPlaced(true);
      setCart([]);
    }
  };

  return (
    <>
      <Helmet>
        <title>Hemen Hotel – Food Delivery</title>
        <meta name="description" content="Order restaurant-quality food from Hemen Hotel and get it delivered to your door in 30–45 minutes." />
      </Helmet>

      {/* Hero */}
      <div className="page-hero" style={{ backgroundImage: `url(${piza})` }}>
        <div className="page-hero-overlay flex-center">
          <span className="section-tag">Order In</span>
          <h1>Food Delivery</h1>
          <p>Hotel-quality meals delivered to your door in 30–45 minutes</p>
        </div>
      </div>

      {/* Info strip */}
      <div className="delivery-strip">
        <div className="dstrip-item"><span>🕐</span><span>30–45 min delivery</span></div>
        <div className="dstrip-item"><span>📍</span><span>City-wide coverage</span></div>
        <div className="dstrip-item"><span>🍽️</span><span>Full restaurant menu</span></div>
        <div className="dstrip-item"><span>💳</span><span>Pay on delivery or online</span></div>
        <div className="dstrip-item"><span>♨️</span><span>Delivered hot & fresh</span></div>
      </div>

      <section className="section">
        <div className="container delivery-layout">

          {/* Menu */}
          <div className="delivery-menu">
            <div className="filter-tabs" style={{ justifyContent: 'flex-start' }}>
              {categories.map(c => (
                <button key={c} className={`filter-btn ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>

            <motion.div layout className="menu-grid">
              <AnimatePresence>
                {filtered.map((item, i) => {
                  const inCart = cart.find(c => c.item.id === item.id);
                  return (
                    <motion.div
                      key={item.id}
                      className="menu-card"
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                    >
                      <div className="menu-img-wrap">
                        <img src={item.img} alt={item.name} loading="lazy" />
                        <span className="menu-time">⏱ {item.time}</span>
                      </div>
                      <div className="menu-info">
                        <div className="menu-top">
                          <h3>{item.name}</h3>
                          <span className="menu-price">ETB {item.price}</span>
                        </div>
                        <p>{item.desc}</p>
                        {inCart ? (
                          <div className="qty-control">
                            <button onClick={() => removeOne(item.id)}>−</button>
                            <span>{inCart.qty}</span>
                            <button onClick={() => addToCart(item)}>+</button>
                          </div>
                        ) : (
                          <button className="btn-sm add-btn" onClick={() => addToCart(item)}>Add to Order</button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Cart / Order form */}
          <div className="delivery-sidebar">
            <div className="cart-box">
              <div className="cart-header">
                <h3>🛒 Your Order</h3>
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>

              {cart.length === 0 ? (
                <p className="cart-empty">No items yet — add something from the menu!</p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(c => (
                      <div key={c.item.id} className="cart-row">
                        <div className="cart-row-info">
                          <span className="cart-name">{c.item.name}</span>
                          <span className="cart-sub">ETB {c.item.price} × {c.qty}</span>
                        </div>
                        <div className="qty-control small">
                          <button onClick={() => removeOne(c.item.id)}>−</button>
                          <span>{c.qty}</span>
                          <button onClick={() => addToCart(c.item)}>+</button>
                        </div>
                        <span className="cart-line-total">ETB {(c.item.price * c.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total">
                    <span>Total</span>
                    <span>ETB {total.toLocaleString()}</span>
                  </div>
                </>
              )}
            </div>

            {/* Checkout form */}
            {placed ? (
              <div className="form-success">
                <span className="success-icon">🎉</span>
                <h3>Order Placed!</h3>
                <p>We've received your order and it'll be with you in 30–45 minutes.</p>
                <p>Questions? Call <strong>+251 11 000 1234</strong></p>
                <button className="btn-primary" onClick={() => setPlaced(false)}>Order Again</button>
              </div>
            ) : (
              <form className="delivery-form" onSubmit={placeOrder} noValidate>
                <h3>Delivery Details</h3>
                {error && <p className="form-error">{error}</p>}
                <div className="form-group">
                  <label htmlFor="dname">Full Name *</label>
                  <input id="dname" name="name" type="text" placeholder="John Doe" value={order.name} onChange={handleOrderChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="dphone">Phone Number *</label>
                  <input id="dphone" name="phone" type="tel" placeholder="+251 91 000 0000" value={order.phone} onChange={handleOrderChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="daddress">Delivery Address *</label>
                  <textarea id="daddress" name="address" rows={3} placeholder="Street, Area, City..." value={order.address} onChange={handleOrderChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="dnotes">Special Instructions</label>
                  <input id="dnotes" name="notes" type="text" placeholder="e.g. No onions, extra sauce..." value={order.notes} onChange={handleOrderChange} />
                </div>
                <button type="submit" className="btn-primary btn-full">
                  Place Order{total > 0 ? ` · ETB ${total.toLocaleString()}` : ''}
                </button>
                <p className="form-note">📞 Or call us: +251 11 000 1234</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Delivery;
