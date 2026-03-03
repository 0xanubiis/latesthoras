import { X } from 'lucide-react';
import { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  size: string;
  price: number;
  quantity: number;
  image: string;
}

export default function Cart({ onBack, onCheckout }: { onBack: () => void; onCheckout: () => void }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: 'STRUCTURE HOODIE',
      size: 'LARGE',
      price: 198,
      quantity: 1,
      image: '/Gothic_Black_Star_Patchwork_Hoodie_Men_Clothing_Oversized_Loose_Fashion_Embroidered_Hooded_Pullover.jpg',
    },
    {
      id: 2,
      name: 'LOGO TEE WHITE',
      size: 'MEDIUM',
      price: 68,
      quantity: 2,
      image: '/download_(11).jpg',
    },
  ]);

  const [couponCode, setCouponCode] = useState('');

  const handleRemove = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 12 : 0;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + shipping + tax;

  return (
    <div style={{ backgroundColor: '#1A1A1A', color: '#FFFFFF', minHeight: '100vh' }}>
      <div className="pt-[80px] sm:pt-[100px] md:pt-[120px] pb-8 sm:pb-12 md:pb-20 px-3 sm:px-4 md:px-[6%]">
        <button
          onClick={onBack}
          className="mb-6 sm:mb-8 md:mb-16 text-[10px] sm:text-[11px] md:text-[12px] uppercase tracking-[0.15em] sm:tracking-[0.2em] opacity-0 animate-card-stagger transition-button hover:-translate-y-0.5"
          style={{ fontWeight: 400, animationFillMode: 'forwards' }}
        >
          Back
        </button>

        <h1
          className="mb-8 sm:mb-12 md:mb-20 uppercase opacity-0 animate-section-fade"
          style={{
            fontSize: 'clamp(1.25rem, 6vw, 4rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            animationDelay: '0.1s',
            animationFillMode: 'forwards',
          }}
        >
          YOUR CART
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8 md:gap-12">
          <div className="lg:col-span-2">
            {cartItems.length === 0 ? (
              <p style={{ fontSize: '13px', opacity: 0.6 }}>Your cart is empty</p>
            ) : (
              <div>
                {cartItems.map((item, index) => (
                  <div key={item.id}>
                    <div
                      className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 py-6 sm:py-8 opacity-0 animate-card-stagger"
                      style={{
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        animationDelay: `${0.2 + index * 0.04}s`,
                        animationFillMode: 'forwards',
                      }}
                    >
                      <div className="flex items-start gap-4 w-full sm:w-auto">
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="mt-1 hover:opacity-50 transition-opacity flex-shrink-0"
                          style={{ fontSize: '14px' }}
                        >
                          <X size={14} strokeWidth={2} />
                        </button>

                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-32 object-cover flex-shrink-0"
                        />
                      </div>

                      <div className="flex-1 w-full">
                        <p
                          style={{
                            fontSize: '12px',
                            fontWeight: 600,
                            marginBottom: '3px',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          style={{
                            fontSize: '11px',
                            opacity: 0.6,
                            letterSpacing: '0.05em',
                          }}
                        >
                          SIZE: {item.size}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                        <div
                          className="text-right sm:text-left flex-shrink-0 order-2 sm:order-1"
                          style={{ minWidth: '50px' }}
                        >
                          <p
                            style={{
                              fontSize: '12px',
                              fontWeight: 500,
                              letterSpacing: '0.05em',
                            }}
                          >
                            ${item.price.toFixed(2)}
                          </p>
                        </div>

                        <div
                          className="flex items-center gap-1 sm:gap-2 flex-shrink-0 order-1 sm:order-2"
                          style={{ border: '1px solid rgba(255,255,255,0.2)' }}
                        >
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            style={{
                              width: '28px',
                              height: '28px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              cursor: 'pointer',
                            }}
                            className="hover:opacity-50 transition-opacity"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                            style={{
                              width: '35px',
                              height: '28px',
                              border: 'none',
                              textAlign: 'center',
                              fontSize: '11px',
                              backgroundColor: 'transparent',
                              borderLeft: '1px solid rgba(255,255,255,0.2)',
                              borderRight: '1px solid rgba(255,255,255,0.2)',
                              color: '#FFFFFF',
                            }}
                          />
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            style={{
                              width: '28px',
                              height: '28px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              cursor: 'pointer',
                            }}
                            className="hover:opacity-50 transition-opacity"
                          >
                            +
                          </button>
                        </div>

                        <div
                          className="text-right flex-shrink-0 order-3"
                          style={{ minWidth: '60px' }}
                        >
                          <p
                            style={{
                              fontSize: '13px',
                              fontWeight: 700,
                              letterSpacing: '0.05em',
                            }}
                          >
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="opacity-0 animate-card-stagger" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            <div style={{ paddingBottom: '10px', marginBottom: '16px' }}>
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                }}
              >
                CART TOTALS
              </p>
            </div>

            <div className="space-y-0">
              <div
                className="flex justify-between py-3 sm:py-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
              >
                <p style={{ fontSize: '11px', letterSpacing: '0.05em', opacity: 0.7 }}>
                  SUBTOTAL
                </p>
                <p style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                  ${subtotal.toFixed(2)}
                </p>
              </div>

              <div
                className="flex justify-between py-3 sm:py-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
              >
                <p style={{ fontSize: '11px', letterSpacing: '0.05em', opacity: 0.7, color: '#FFFFFF' }}>
                  SHIPPING
                </p>
                <p style={{ fontSize: '11px', letterSpacing: '0.05em', color: '#FFFFFF' }}>
                  ${shipping.toFixed(2)}
                </p>
              </div>

              <div
                className="flex justify-between py-3 sm:py-4"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
              >
                <p style={{ fontSize: '11px', letterSpacing: '0.05em', opacity: 0.7, color: '#FFFFFF' }}>
                  TAX
                </p>
                <p style={{ fontSize: '11px', letterSpacing: '0.05em', color: '#FFFFFF' }}>
                  ${tax.toFixed(2)}
                </p>
              </div>

              <div
                className="flex justify-between py-4 sm:py-6"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
              >
                <p
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                  }}
                >
                  TOTAL
                </p>
                <p
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    color: '#FFFFFF',
                  }}
                >
                  ${total.toFixed(2)}
                </p>
              </div>
            </div>

            <button
              onClick={onCheckout}
              style={{
                width: '100%',
                padding: '14px 0',
                backgroundColor: '#FFFFFF',
                color: '#1A1A1A',
                border: 'none',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                marginTop: '20px',
              }}
              className="hover:opacity-80 transition-button-click active:scale-[0.97]"
            >
              PROCEED TO CHECKOUT
            </button>

            <a
              href="#"
              style={{
                display: 'block',
                marginTop: '10px',
                fontSize: '11px',
                opacity: 0.6,
                letterSpacing: '0.05em',
                textDecoration: 'underline',
                textAlign: 'center',
              }}
              className="hover:opacity-40 transition-opacity"
            >
              CONTINUE SHOPPING
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
