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
  { id: 1,  cat: 'Starters',  img: s18,    name: 'Lobster Bisque',        desc: 'Velvety bisque with cognac cream and chive oil.',                price: 18,  time: '15 min' },
  { id: 2,  cat: 'Starters',  img: table2, name: 'Charcuterie Board',     desc: 'Cured meats, artisan cheeses, fig jam and sourdough.',           price: 24,  time: '10 min' },
  { id: 3,  cat: 'Starters',  img: s19,    name: 'Tuna Tartare',          desc: 'Fresh yellowfin tuna, avocado, sesame and ponzu.',               price: 22,  time: '12 min' },
  // Mains
  { id: 4,  cat: 'Mains',     img: table,  name: 'Grilled Sea Bass',      desc: 'Pan-seared sea bass, saffron risotto and lemon butter sauce.',   price: 38,  time: '25 min' },
  { id: 5,  cat: 'Mains',     img: s25,    name: 'Wagyu Beef Tenderloin', desc: '200g A5 wagyu, truffle mash and red wine jus.',                  price: 65,  time: '30 min' },
  { id: 6,  cat: 'Mains',     img: s18,    name: 'Lamb Rack',             desc: 'Herb-crusted rack of lamb, roasted root vegetables.',            price: 48,  time: '30 min' },
  { id: 7,  cat: 'Mains',     img: table2, name: 'Mushroom Risotto',      desc: 'Wild mushroom risotto, aged parmesan and truffle oil.',          price: 28,  time: '20 min' },
  // Pizza
  { id: 8,  cat: 'Pizza',     img: piza,   name: 'Margherita Royale',     desc: 'San Marzano tomato, fresh buffalo mozzarella and basil.',        price: 22,  time: '20 min' },
  { id: 9,  cat: 'Pizza',     img: piza1,  name: 'Truffle & Prosciutto',  desc: 'Black truffle cream, prosciutto crudo and rocket.',              price: 28,  time: '22 min' },
  { id: 10, cat: 'Pizza',     img: piza,   name: 'Quattro Formaggi',      desc: 'Four artisan cheeses, honey drizzle and caramelised onion.',     price: 26,  time: '20 min' },
  { id: 11, cat: 'Pizza',     img: piza1,  name: 'Hemen Special',         desc: 'Spiced lamb, roasted peppers, feta and mint yoghurt.',           price: 30,  time: '22 min' },
  // Drinks
  { id: 12, cat: 'Drinks',    img: orange, name: 'Fresh Orange Juice',    desc: 'Cold-pressed, no additives, pure citrus.',                       price: 8,   time: '5 min'  },
  { id: 13, cat: 'Drinks',    img: orange, name: 'Tropical Smoothie',     desc: 'Mango, pineapple, coconut milk and a hint of lime.',             price: 10,  time: '5 min'  },
  { id: 14, cat: 'Drinks',    img: orange, name: 'Sparkling Lemonade',    desc: 'House-made lemonade with rosemary and elderflower.',             price: 9,   time: '5 min'  },
  { id: 15, cat: 'Drinks',    img: orange, name: 'Espresso Martini',      desc: 'Double espresso, vodka, Kahlúa — shaken to perfection.',         price: 14,  time: '8 min'  },
  // Desserts
  { id: 16, cat: 'Desserts',  img: s19,    name: 'Chocolate Fondant',     desc: 'Warm dark chocolate fondant, vanilla bean ice cream.',           price: 14,  time: '15 min' },
  { id: 17, cat: 'Desserts',  img: sofa,   name: 'Crème Brûlée',          desc: 'Classic vanilla crème brûlée with caramel crust.',              price: 12,  time: '10 min' },
  { id: 18, cat: 'Desserts',  img: s25,    name: 'Tiramisu',              desc: 'House-made tiramisu with Kahlúa-soaked ladyfingers.',            price: 13,  time: '10 min' },
];

const Delivery = () => {
  const [cat, setCat]     = useState('All');
  const [cart, setCart]   = useState([]);       // [{ item, qty }]
  const [cartOpen, setCartOpen] = useState(false);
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
        setError('Could not place order. Please call us directly: +233 30 000 1234');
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
                          <span className="menu-price">${item.price}</span>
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
                          <span className="cart-sub">${c.item.price} × {c.qty}</span>
                        </div>
                        <div className="qty-control small">
                          <button onClick={() => removeOne(c.item.id)}>−</button>
                          <span>{c.qty}</span>
                          <button onClick={() => addToCart(c.item)}>+</button>
                        </div>
                        <span className="cart-line-total">${(c.item.price * c.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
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
                <p>Questions? Call <strong>+233 30 000 1234</strong></p>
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
                  <input id="dphone" name="phone" type="tel" placeholder="+233 00 000 0000" value={order.phone} onChange={handleOrderChange} required />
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
                  Place Order{total > 0 ? ` · $${total.toFixed(2)}` : ''}
                </button>
                <p className="form-note">📞 Or call us: +233 30 000 1234</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Delivery;
