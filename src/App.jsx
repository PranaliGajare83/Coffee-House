import { useEffect, useState } from 'react';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ProductModal from './components/ProductModal';
import ToastNotification from './components/ToastNotification';
import VerdantAssistant from './components/VerdantAssistant';
import { MILK_OPTIONS, SIZE_OPTIONS } from './data/menuData';
import AboutPage from './pages/AboutPage';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import RewardsPage from './pages/RewardsPage';

const CART_STORAGE_KEY = 'verdant_roast_cart_v1';

function loadInitialCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [cartItems, setCartItems] = useState(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = window.setTimeout(() => setToastMessage(''), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = ({ product, size, milk, unitPrice, quantity }) => {
    const cartKey = `${product.id}__${size}__${milk}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          image: product.image,
          illustration: product.illustration,
          size,
          milk,
          unitPrice,
          quantity,
        },
      ];
    });
    setToastMessage(`Added ${quantity} × ${product.name} (${size}) to bag.`);
  };

  const handleQuickAdd = (product) => {
    handleAddToCart({
      product,
      size: SIZE_OPTIONS[0].id,
      milk: MILK_OPTIONS[0],
      unitPrice: product.price,
      quantity: 1,
    });
  };

  const handleUpdateQuantity = (cartKey, nextQuantity) => {
    if (nextQuantity <= 0) {
      handleRemoveItem(cartKey);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const handleRemoveItem = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
    setToastMessage('Removed item from your bag.');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#1A1A1A]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}
        {activePage === 'menu' && (
          <MenuPage
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}
        {activePage === 'rewards' && (
          <RewardsPage
            onNavigate={handleNavigate}
            onSelectProduct={setSelectedProduct}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} onNotify={setToastMessage} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNavigateMenu={() => handleNavigate('menu')}
      />

      <ToastNotification
        message={toastMessage}
        onDismiss={() => setToastMessage('')}
      />

      <VerdantAssistant
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
      />
    </div>
  );
}
