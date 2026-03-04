import { useState, useEffect, useRef } from 'react';
import { ranks, crates, storeItems, serverStats, type CartItem, type Rank, type Crate } from './data';

// ==================== LOGIN MODAL ====================
function LoginModal({ onClose, onLogin }: { onClose: () => void; onLogin: (u: string) => void }) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) { setError('Please fill in all fields'); return; }
    if (tab === 'register' && !email) { setError('Please enter your email'); return; }
    if (username.length < 3) { setError('Username must be at least 3 characters'); return; }
    onLogin(username);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[#1a1a2e] border border-white/10 rounded-3xl p-8 max-w-md w-full animate-slide-up shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-3xl shadow-lg shadow-green-500/20">⛏️</div>
          <h2 className="font-heading text-2xl font-bold text-white">Welcome to MCStore</h2>
          <p className="text-gray-400 text-sm mt-1">Enter your Minecraft username to continue</p>
        </div>

        <div className="flex mb-6 bg-white/5 rounded-xl p-1">
          <button onClick={() => { setTab('login'); setError(''); }} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'login' ? 'bg-green-600 text-white shadow-lg shadow-green-500/20' : 'text-gray-400 hover:text-white'}`}>Login</button>
          <button onClick={() => { setTab('register'); setError(''); }} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'register' ? 'bg-red-600 text-white shadow-lg shadow-red-500/20' : 'text-gray-400 hover:text-white'}`}>Register</button>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-3 mb-4 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm font-medium block mb-1.5">Minecraft Username</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500/30 placeholder-gray-500 transition-all" placeholder="Steve" />
          </div>
          {tab === 'register' && (
            <div>
              <label className="text-gray-300 text-sm font-medium block mb-1.5">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500/30 placeholder-gray-500 transition-all" placeholder="steve@minecraft.net" />
            </div>
          )}
          <div>
            <label className="text-gray-300 text-sm font-medium block mb-1.5">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500/30 placeholder-gray-500 transition-all" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full btn-primary text-white py-3.5 rounded-xl font-semibold text-sm">
            {tab === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <button onClick={onClose} className="mt-4 w-full text-gray-500 hover:text-gray-300 text-sm transition-colors py-2">Cancel</button>
      </div>
    </div>
  );
}

// ==================== CART SIDEBAR ====================
function CartSidebar({ cart, onClose, onRemove, onUpdateQty, onClear }: {
  cart: CartItem[]; onClose: () => void; onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void; onClear: () => void;
}) {
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-md bg-[#12121f] border-l border-white/10 p-6 overflow-y-auto animate-slide-up">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-heading text-xl font-bold text-white">Shopping Cart</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-all text-lg">✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 opacity-30">🛒</div>
            <p className="text-gray-400 font-medium">Your cart is empty</p>
            <p className="text-gray-500 text-sm mt-1">Browse our store to find items!</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {cart.map(item => (
                <div key={item.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                  <span className="text-2xl w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white text-sm font-semibold truncate">{item.name}</h3>
                    <p className="text-green-400 text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => onUpdateQty(item.id, Math.max(0, item.quantity - 1))} className="w-7 h-7 rounded-lg bg-white/5 text-white hover:bg-red-500/20 hover:text-red-400 flex items-center justify-center text-sm font-bold transition-all">−</button>
                    <span className="text-white text-sm font-semibold w-6 text-center">{item.quantity}</span>
                    <button onClick={() => onUpdateQty(item.id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-white/5 text-white hover:bg-green-500/20 hover:text-green-400 flex items-center justify-center text-sm font-bold transition-all">+</button>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="text-gray-500 hover:text-red-400 transition-colors text-sm">✕</button>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Subtotal</span>
                <span className="text-white font-medium">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Tax</span>
                <span className="text-white font-medium">$0.00</span>
              </div>
              <div className="flex justify-between text-lg border-t border-white/10 pt-3">
                <span className="text-green-400 font-heading font-bold">Total</span>
                <span className="text-green-400 font-heading font-bold">${total.toFixed(2)}</span>
              </div>
              <button className="w-full btn-primary text-white py-4 rounded-2xl font-semibold text-sm mt-4">
                💳 Checkout with PayPal
              </button>
              <button onClick={onClear} className="w-full bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 py-3 rounded-2xl text-sm font-medium transition-all">
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ==================== RANK CARD ====================
function RankCard({ rank, onAdd }: { rank: Rank; onAdd: (r: Rank) => void }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`relative glass rounded-3xl overflow-hidden card-hover ${rank.popular ? 'ring-2 ring-red-500/60 scale-[1.02]' : ''}`}>
      {rank.popular && (
        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10 shadow-lg shadow-red-500/30">POPULAR</div>
      )}
      <div className={`bg-gradient-to-br ${rank.color} p-8 text-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <div className="text-5xl mb-3 animate-float">{rank.icon}</div>
          <h3 className="font-heading text-2xl font-bold text-white">{rank.name}</h3>
        </div>
      </div>
      <div className="p-6">
        <div className="text-center mb-5">
          <span className="font-heading text-4xl font-bold text-gradient-green">${rank.price}</span>
          <span className="text-gray-500 text-sm ml-1">/ lifetime</span>
        </div>
        <ul className="space-y-2.5 mb-6">
          {rank.perks.slice(0, expanded ? undefined : 4).map((perk, i) => (
            <li key={i} className="text-gray-300 text-sm flex items-start gap-2.5">
              <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span> {perk}
            </li>
          ))}
          {rank.perks.length > 4 && (
            <button onClick={() => setExpanded(!expanded)} className="text-green-400 hover:text-green-300 text-sm font-medium w-full text-left">
              {expanded ? '↑ Show less' : `↓ +${rank.perks.length - 4} more perks`}
            </button>
          )}
        </ul>
        <button onClick={() => onAdd(rank)} className="w-full btn-danger text-white py-3 rounded-xl font-semibold text-sm">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

// ==================== CRATE CARD ====================
function CrateCard({ crate, onAdd }: { crate: Crate; onAdd: (c: Crate) => void }) {
  const [isShaking, setIsShaking] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const rarityColors: Record<string, string> = {
    Common: 'text-gray-400', Rare: 'text-blue-400', Epic: 'text-purple-400', Legendary: 'text-amber-400'
  };
  const rarityBg: Record<string, string> = {
    Common: 'bg-gray-400/10', Rare: 'bg-blue-400/10', Epic: 'bg-purple-400/10', Legendary: 'bg-amber-400/10'
  };

  return (
    <div className="glass rounded-3xl overflow-hidden card-hover">
      <div className={`bg-gradient-to-br ${crate.color} p-8 text-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <div className={`text-5xl mb-3 cursor-pointer ${isShaking ? 'animate-crate-shake' : 'animate-float'}`}
            onClick={() => { setIsShaking(true); setTimeout(() => setIsShaking(false), 500); }}>
            {crate.icon}
          </div>
          <h3 className="font-heading text-xl font-bold text-white">{crate.name}</h3>
          <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold ${rarityColors[crate.rarity]} ${rarityBg[crate.rarity]}`}>{crate.rarity}</span>
        </div>
      </div>
      <div className="p-6">
        <div className="text-center mb-5">
          <span className="font-heading text-3xl font-bold text-gradient-green">${crate.price}</span>
          <span className="text-gray-500 text-sm ml-1">/ key</span>
        </div>
        <button onClick={() => setShowItems(!showItems)} className="w-full mb-3 bg-white/5 hover:bg-white/10 text-gray-300 py-2.5 rounded-xl text-sm font-medium transition-all">
          {showItems ? '↑ Hide Items' : '↓ Possible Items'}
        </button>
        {showItems && (
          <ul className="space-y-1.5 mb-4 bg-white/3 rounded-xl p-3">
            {crate.items.map((item, i) => (
              <li key={i} className="text-gray-300 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0"></span> {item}
              </li>
            ))}
          </ul>
        )}
        <button onClick={() => onAdd(crate)} className="w-full btn-primary text-white py-3 rounded-xl font-semibold text-sm">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

// ==================== NOTIFICATION ====================
function Notification({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-6 py-3.5 rounded-2xl shadow-xl shadow-green-500/20 text-sm font-medium animate-slide-up flex items-center gap-2">
      <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">✓</span> {message}
    </div>
  );
}

// ==================== SALE BANNER ====================
function SaleBanner() {
  const [timeLeft, setTimeLeft] = useState({ h: 23, m: 59, s: 59 });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-red-600/20 via-red-500/10 to-green-600/20 border border-red-500/20">
      <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-green-600 opacity-5"></div>
      <div className="relative p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs font-semibold mb-2">
            <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse"></span> LIMITED TIME SALE
          </div>
          <h2 className="font-heading text-xl md:text-2xl font-bold text-white">Summer Sale — 25% OFF Everything!</h2>
          <p className="text-gray-400 text-sm mt-1">Use code <span className="text-green-400 font-bold bg-green-400/10 px-2 py-0.5 rounded">SUMMER25</span> at checkout</p>
        </div>
        <div className="flex gap-2">
          {[
            { v: timeLeft.h, l: 'HRS' },
            { v: timeLeft.m, l: 'MIN' },
            { v: timeLeft.s, l: 'SEC' },
          ].map((t, i) => (
            <div key={i} className="glass-strong rounded-xl px-4 py-3 min-w-[68px] text-center">
              <div className="font-heading text-2xl font-bold text-red-400">{String(t.v).padStart(2, '0')}</div>
              <div className="text-gray-500 text-[10px] font-semibold tracking-widest">{t.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [page, setPage] = useState<'home' | 'ranks' | 'crates' | 'store' | 'profile'>('home');
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notification, setNotification] = useState('');
  const [storeCategory, setStoreCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [playerCount, setPlayerCount] = useState(serverStats.players);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlayerCount(p => p + Math.floor(Math.random() * 11) - 5);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (id: string, name: string, price: number, icon: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing) return prev.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { id, name, price, quantity: 1, icon }];
    });
    setNotification(`${name} added to cart!`);
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(i => i.id !== id));
  const updateCartQty = (id: string, qty: number) => {
    if (qty <= 0) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const filteredItems = storeItems.filter(item => {
    const matchCat = storeCategory === 'All' || item.category === storeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const categories = ['All', ...Array.from(new Set(storeItems.map(i => i.category)))];

  const navItems = [
    { key: 'home' as const, icon: '🏠', label: 'Home' },
    { key: 'ranks' as const, icon: '👑', label: 'Ranks' },
    { key: 'crates' as const, icon: '🎁', label: 'Crates' },
    { key: 'store' as const, icon: '🏪', label: 'Store' },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 bg-[#0f0f1a]/80 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-green-500/20">⛏️</div>
            <span className="font-heading text-lg font-bold hidden sm:block"><span className="text-gradient-green">MC</span><span className="text-gradient-red">Store</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-2xl p-1">
            {navItems.map(p => (
              <button key={p.key} onClick={() => setPage(p.key)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${page === p.key ? 'bg-green-600 text-white shadow-lg shadow-green-500/20' : 'text-gray-400 hover:text-white'}`}>
                {p.icon} {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Server Status */}
            <div className="hidden lg:flex items-center gap-2 glass rounded-full px-4 py-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">{playerCount.toLocaleString()} online</span>
            </div>

            {/* Cart */}
            <button onClick={() => setShowCart(true)} className="relative glass rounded-xl p-2.5 hover:bg-white/10 transition-all">
              <span className="text-lg">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg shadow-red-500/30">{cartCount}</span>
              )}
            </button>

            {/* User */}
            {user ? (
              <div className="flex items-center gap-2">
                <button onClick={() => setPage('profile')} className="flex items-center gap-2 glass rounded-xl px-3 py-2 hover:bg-white/10 transition-all">
                  <img src={`https://mc-heads.net/avatar/${user}/32`} alt={user} className="w-7 h-7 rounded-lg" />
                  <span className="text-green-400 text-sm font-medium hidden sm:block">{user}</span>
                </button>
                <button onClick={() => { setUser(null); setNotification('Logged out!'); }} className="text-gray-500 hover:text-red-400 text-sm font-medium transition-colors p-2">↪</button>
              </div>
            ) : (
              <button onClick={() => setShowLogin(true)} className="btn-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold">
                Login
              </button>
            )}

            {/* Mobile menu */}
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden glass rounded-xl p-2.5 hover:bg-white/10 transition-all">
              <span className="text-lg">{mobileMenu ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-[#12121f] border-t border-white/5 p-4 space-y-1 animate-slide-up">
            {navItems.map(p => (
              <button key={p.key} onClick={() => { setPage(p.key); setMobileMenu(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${page === p.key ? 'bg-green-600/20 text-green-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                {p.icon} {p.label}
              </button>
            ))}
            <div className="flex items-center gap-2 glass rounded-xl px-4 py-3 mt-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">{playerCount.toLocaleString()} players online</span>
            </div>
          </div>
        )}
      </nav>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* ========== HOME PAGE ========== */}
        {page === 'home' && (
          <div>
            {/* Hero */}
            <div className="relative overflow-hidden rounded-3xl mb-12">
              <div className="absolute inset-0 bg-gradient-to-br from-green-600/30 via-emerald-600/10 to-red-600/20"></div>
              <div className="absolute inset-0 bg-[#0f0f1a]/40"></div>
              <div className="relative px-8 py-20 md:py-28 text-center">
                <div className="text-6xl md:text-7xl mb-6 animate-float">⛏️</div>
                <h1 className="font-heading text-4xl md:text-6xl font-black mb-4">
                  <span className="text-gradient-green">MC</span><span className="text-gradient-red">Store</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                  The ultimate Minecraft server shop. Get ranks, crates, keys, kits, and more to enhance your gameplay!
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button onClick={() => setPage('ranks')} className="btn-danger text-white px-8 py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2">
                    👑 View Ranks
                  </button>
                  <button onClick={() => setPage('store')} className="btn-primary text-white px-8 py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2">
                    🏪 Browse Store
                  </button>
                </div>
              </div>
            </div>

            <SaleBanner />

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
              {[
                { icon: '👥', label: 'Online Players', value: playerCount.toLocaleString(), color: 'text-green-400' },
                { icon: '📊', label: 'Server Uptime', value: serverStats.uptime, color: 'text-blue-400' },
                { icon: '💬', label: 'Discord Members', value: serverStats.discord.toLocaleString(), color: 'text-purple-400' },
                { icon: '🛒', label: 'Total Sales', value: serverStats.totalSales.toLocaleString(), color: 'text-red-400' },
              ].map((stat, i) => (
                <div key={i} className="glass rounded-2xl p-5 text-center card-hover">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className={`font-heading text-xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-gray-500 text-xs font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Featured Items */}
            <div className="text-center mb-8">
              <h2 className="font-heading text-2xl md:text-3xl font-bold">
                <span className="text-gradient-red">Featured</span>{' '}
                <span className="text-gradient-green">Items</span>
              </h2>
              <p className="text-gray-500 text-sm mt-2">Handpicked deals just for you</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
              {[ranks[1], crates[3]].map((item, i) => (
                <div key={i} className="glass rounded-3xl p-6 text-center card-hover cursor-pointer animate-pulse-glow"
                  onClick={() => setPage(i === 0 ? 'ranks' : 'crates')}>
                  <div className="text-5xl mb-4 animate-float">{item.icon}</div>
                  <h3 className="font-heading text-lg font-bold text-white mb-1">{item.name}</h3>
                  <p className="font-heading text-2xl font-bold text-gradient-green mb-3">${item.price}</p>
                  <span className="text-gray-400 text-sm">Click to view →</span>
                </div>
              ))}
              <div className="glass rounded-3xl p-6 text-center card-hover cursor-pointer"
                onClick={() => setPage('store')}>
                <div className="text-5xl mb-4 animate-float">🎉</div>
                <h3 className="font-heading text-lg font-bold text-white mb-1">Bundle Deal</h3>
                <p className="font-heading text-2xl font-bold text-gradient-red mb-1">$29.99</p>
                <p className="text-gray-500 text-sm line-through mb-2">$49.99</p>
                <span className="text-gray-400 text-sm">Click to view →</span>
              </div>
            </div>

            {/* Recent Purchases */}
            <div className="glass rounded-3xl p-6 mb-12">
              <h3 className="font-heading text-lg font-bold text-green-400 mb-5 text-center">Recent Purchases</h3>
              <div className="space-y-2">
                {[
                  { user: 'xXDragonSlayerXx', item: 'MVP+ Rank', time: '2 min ago' },
                  { user: 'CreeperKing99', item: 'Legendary Crate x5', time: '5 min ago' },
                  { user: 'BuilderPro', item: 'Common Key x3', time: '8 min ago' },
                  { user: 'PvPMaster2024', item: 'Legend Rank', time: '12 min ago' },
                  { user: 'MinecraftMom', item: '10,000 Coins', time: '15 min ago' },
                ].map((p, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/3 rounded-xl px-4 py-3 hover:bg-white/5 transition-all">
                    <img src={`https://mc-heads.net/avatar/${p.user}/24`} alt="" className="w-6 h-6 rounded-md" />
                    <span className="text-green-400 text-sm font-medium">{p.user}</span>
                    <span className="text-gray-600 text-sm">purchased</span>
                    <span className="text-white text-sm font-medium">{p.item}</span>
                    <span className="text-gray-600 text-xs ml-auto hidden sm:block">{p.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="text-center mb-8">
              <h2 className="font-heading text-2xl md:text-3xl font-bold">
                <span className="text-gradient-green">How</span>{' '}
                <span className="text-gradient-red">It Works</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
              {[
                { step: '1', icon: '🎮', title: 'Choose Items', desc: 'Browse ranks, crates, keys and more' },
                { step: '2', icon: '🛒', title: 'Add to Cart', desc: 'Select your desired items' },
                { step: '3', icon: '💳', title: 'Checkout', desc: 'Pay securely via PayPal or Card' },
                { step: '4', icon: '⚡', title: 'Instant Delivery', desc: 'Items delivered in-game instantly' },
              ].map((s, i) => (
                <div key={i} className="glass rounded-2xl p-6 text-center card-hover">
                  <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-green-500 rounded-xl flex items-center justify-center text-sm font-bold text-white mx-auto mb-4">{s.step}</div>
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h3 className="text-white font-semibold text-sm mb-1">{s.title}</h3>
                  <p className="text-gray-500 text-xs">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========== RANKS PAGE ========== */}
        {page === 'ranks' && (
          <div>
            <div className="text-center mb-10">
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3"><span className="text-gradient-red">Server</span>{' '}<span className="text-gradient-green">Ranks</span></h1>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">Upgrade your experience with exclusive perks, commands, and abilities. All ranks are permanent and one-time purchase!</p>
            </div>

            <SaleBanner />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {ranks.map(rank => (
                <RankCard key={rank.id} rank={rank} onAdd={r => addToCart(r.id, r.name + ' Rank', r.price, r.icon)} />
              ))}
            </div>

            {/* Rank Comparison */}
            <div className="glass rounded-3xl p-6 overflow-x-auto">
              <h3 className="font-heading text-xl font-bold text-center text-green-400 mb-6">Rank Comparison</h3>
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-gray-400 text-sm font-medium py-3 px-4">Feature</th>
                    {ranks.map(r => (
                      <th key={r.id} className="text-center text-sm font-semibold py-3 px-2">
                        <span className="text-white">{r.icon} {r.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {['Colored Chat', 'Fly Command', 'Custom Nick', 'Particle Effects', 'Creative Mode', 'Daily Crate Key', 'Staff Chat', 'Priority Support'].map((feat, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                      <td className="text-gray-300 text-sm py-3 px-4">{feat}</td>
                      {ranks.map((_, ri) => (
                        <td key={ri} className="text-center py-3 px-2">
                          {ri >= Math.floor(i / 2) ? <span className="text-green-400 text-sm">✓</span> : <span className="text-red-500/50 text-sm">✗</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========== CRATES PAGE ========== */}
        {page === 'crates' && (
          <div>
            <div className="text-center mb-10">
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3"><span className="text-gradient-green">Crate</span>{' '}<span className="text-gradient-red">Keys</span></h1>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">Try your luck with our crate system! Each crate contains amazing rewards from weapons to exclusive cosmetics.</p>
            </div>

            <SaleBanner />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {crates.map(crate => (
                <CrateCard key={crate.id} crate={crate} onAdd={c => addToCart(c.id, c.name + ' Key', c.price, c.icon)} />
              ))}
            </div>

            {/* Crate Bundles */}
            <div className="text-center mb-8">
              <h2 className="font-heading text-2xl font-bold"><span className="text-gradient-red">Bundle</span>{' '}<span className="text-gradient-green">Deals</span></h2>
              <p className="text-gray-500 text-sm mt-2">Save more when you buy in bulk</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { name: 'Starter Bundle', keys: '5 Common + 2 Rare', price: 12.99, originalPrice: 19.93, icon: '📦', savings: '35%' },
                { name: 'Pro Bundle', keys: '3 Rare + 2 Epic + 1 Legendary', price: 39.99, originalPrice: 54.93, icon: '🎊', savings: '27%' },
                { name: 'Ultimate Bundle', keys: '5 of each type', price: 69.99, originalPrice: 109.85, icon: '🌈', savings: '36%' },
              ].map((bundle, i) => (
                <div key={i} className="glass rounded-3xl p-6 text-center card-hover relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg shadow-red-500/30">-{bundle.savings}</div>
                  <div className="text-4xl mb-4 animate-float">{bundle.icon}</div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2">{bundle.name}</h3>
                  <p className="text-gray-400 text-sm mb-3">{bundle.keys}</p>
                  <p className="text-gray-500 text-sm line-through">${bundle.originalPrice}</p>
                  <p className="font-heading text-3xl font-bold text-gradient-green mb-5">${bundle.price}</p>
                  <button onClick={() => addToCart(`bundle-${i}`, bundle.name, bundle.price, bundle.icon)}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0">
                    Add Bundle
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========== STORE PAGE ========== */}
        {page === 'store' && (
          <div>
            <div className="text-center mb-10">
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-3"><span className="text-gradient-green">Item</span>{' '}<span className="text-gradient-red">Store</span></h1>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">Browse our full selection of keys, currency, kits, commands, cosmetics, and more!</p>
            </div>

            <SaleBanner />

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-3 mb-8">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
                <input type="text" placeholder="Search items..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500/30 placeholder-gray-500 transition-all" />
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setStoreCategory(cat)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${storeCategory === cat ? 'bg-green-600 text-white shadow-lg shadow-green-500/20' : 'glass text-gray-400 hover:text-white'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map(item => (
                <div key={item.id} className="glass rounded-2xl p-5 card-hover group">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl group-hover:scale-110 transition-transform w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl">{item.icon}</span>
                    <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-lg text-xs font-medium">{item.category}</span>
                  </div>
                  <h3 className="text-white text-sm font-semibold mb-1">{item.name}</h3>
                  <p className="text-gray-500 text-xs mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xl font-bold text-gradient-green">${item.price}</span>
                    <button onClick={() => addToCart(item.id, item.name, item.price, item.icon)}
                      className="btn-danger text-white px-4 py-2 rounded-xl text-xs font-semibold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {filteredItems.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4 opacity-30">🔍</div>
                <p className="text-gray-400 font-medium">No items found</p>
                <p className="text-gray-500 text-sm mt-1">Try a different search or category</p>
              </div>
            )}
          </div>
        )}

        {/* ========== PROFILE PAGE ========== */}
        {page === 'profile' && (
          <div>
            {!user ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4 opacity-30">🔒</div>
                <h2 className="font-heading text-2xl font-bold text-white mb-3">Please Login First</h2>
                <p className="text-gray-400 text-sm mb-6">You need to login to view your profile</p>
                <button onClick={() => setShowLogin(true)}
                  className="btn-primary text-white px-8 py-4 rounded-2xl font-semibold text-sm">
                  Login Now
                </button>
              </div>
            ) : (
              <div className="max-w-4xl mx-auto">
                <div className="glass rounded-3xl overflow-hidden mb-6">
                  <div className="bg-gradient-to-r from-green-600/80 to-red-600/60 p-8 relative">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative flex flex-col sm:flex-row items-center gap-6">
                      <img src={`https://mc-heads.net/avatar/${user}/100`} alt={user} className="w-24 h-24 rounded-2xl border-4 border-white/20 shadow-2xl" />
                      <div className="text-center sm:text-left">
                        <h1 className="font-heading text-2xl font-bold text-white">{user}</h1>
                        <p className="text-green-200 text-sm mt-0.5">Member since 2024</p>
                        <div className="flex gap-2 mt-3 justify-center sm:justify-start">
                          <span className="bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">VIP+</span>
                          <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-xs font-semibold">Beta Tester</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { label: 'Rank', value: 'VIP+', icon: '👑' },
                        { label: 'Coins', value: '12,500', icon: '🪙' },
                        { label: 'Play Time', value: '342h', icon: '⏰' },
                        { label: 'Purchases', value: '7', icon: '🛒' },
                      ].map((s, i) => (
                        <div key={i} className="bg-white/3 rounded-2xl p-4 text-center">
                          <div className="text-xl mb-1">{s.icon}</div>
                          <div className="text-white font-semibold text-sm">{s.value}</div>
                          <div className="text-gray-500 text-xs mt-0.5">{s.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Purchase History */}
                <div className="glass rounded-3xl p-6 mb-6">
                  <h2 className="font-heading text-lg font-bold text-green-400 mb-4">Purchase History</h2>
                  <div className="space-y-2">
                    {[
                      { item: 'VIP+ Rank', price: '$9.99', date: 'Dec 15, 2024', status: 'Delivered' },
                      { item: 'Rare Crate Key x3', price: '$14.97', date: 'Dec 10, 2024', status: 'Delivered' },
                      { item: '5,000 Coins', price: '$7.99', date: 'Nov 28, 2024', status: 'Delivered' },
                      { item: 'Warrior Kit', price: '$3.99', date: 'Nov 15, 2024', status: 'Delivered' },
                    ].map((p, i) => (
                      <div key={i} className="flex items-center justify-between bg-white/3 rounded-xl px-4 py-3.5 hover:bg-white/5 transition-all">
                        <div>
                          <div className="text-white text-sm font-medium">{p.item}</div>
                          <div className="text-gray-500 text-xs mt-0.5">{p.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 text-sm font-semibold">{p.price}</div>
                          <div className="text-green-500 text-xs mt-0.5 flex items-center gap-1 justify-end">✓ {p.status}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Settings */}
                <div className="glass rounded-3xl p-6">
                  <h2 className="font-heading text-lg font-bold text-red-400 mb-4">Account Settings</h2>
                  <div className="space-y-2.5">
                    {[
                      { label: 'Email Notifications', enabled: true },
                      { label: 'Discord Notifications', enabled: true },
                      { label: 'Two-Factor Auth', enabled: false },
                    ].map((setting, i) => (
                      <div key={i} className="flex items-center justify-between bg-white/3 rounded-xl px-4 py-3.5">
                        <span className="text-gray-300 text-sm">{setting.label}</span>
                        <div className={`w-11 h-6 ${setting.enabled ? 'bg-green-500' : 'bg-gray-600'} rounded-full relative cursor-pointer transition-colors`}>
                          <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${setting.enabled ? 'right-0.5' : 'left-0.5'}`}></div>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => { setUser(null); setPage('home'); setNotification('Logged out successfully!'); }}
                      className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 py-3.5 rounded-xl text-sm font-semibold transition-all mt-2">
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-lg">⛏️</div>
                <span className="font-heading text-lg font-bold text-white">MCStore</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">The best Minecraft server store. Secure payments, instant delivery, 24/7 support.</p>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Store</h4>
              <ul className="space-y-2">
                {['Ranks', 'Crates', 'Keys', 'Currency', 'Kits', 'Commands'].map(item => (
                  <li key={item}><button className="text-gray-500 hover:text-green-400 text-sm transition-colors">{item}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Support</h4>
              <ul className="space-y-2">
                {['Discord', 'FAQ', 'Terms of Service', 'Refund Policy', 'Contact Us'].map(item => (
                  <li key={item}><button className="text-gray-500 hover:text-green-400 text-sm transition-colors">{item}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Server Info</h4>
              <div className="space-y-2">
                <div className="glass rounded-xl px-4 py-3">
                  <p className="text-gray-500 text-xs">Server IP</p>
                  <p className="text-green-400 text-sm font-medium">play.mcstore.net</p>
                </div>
                <div className="glass rounded-xl px-4 py-3">
                  <p className="text-gray-500 text-xs">Version</p>
                  <p className="text-white text-sm font-medium">1.20.4 - 1.21</p>
                </div>
                <div className="glass rounded-xl px-4 py-3">
                  <p className="text-gray-500 text-xs">Discord</p>
                  <p className="text-purple-400 text-sm font-medium">discord.gg/mcstore</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">© 2024 MCStore. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="text-gray-600 text-sm">💳 PayPal</span>
              <span className="text-gray-600 text-sm">💳 Stripe</span>
              <span className="text-gray-600 text-sm">🔒 Secure</span>
            </div>
            <p className="text-gray-700 text-xs">Not affiliated with Mojang AB</p>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={u => { setUser(u); setShowLogin(false); setNotification(`Welcome, ${u}!`); }} />}
      {showCart && <CartSidebar cart={cart} onClose={() => setShowCart(false)} onRemove={removeFromCart} onUpdateQty={updateCartQty} onClear={() => setCart([])} />}
      {notification && <Notification message={notification} onClose={() => setNotification('')} />}
    </div>
  );
}
