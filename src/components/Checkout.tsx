import { useState } from 'react';
import { DiscountCode, Order, OrderItem } from '../types/product';

interface Props {
  onBack: () => void;
}

export default function Checkout({ onBack }: Props) {
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'apple'>('card');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percentage: number; amount: number } | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    country: '',
    city: '',
    address: '',
    zip: '',
  });

  const cartItems = [
    {
      id: 1,
      name: 'STRUCTURE HOODIE',
      size: 'LARGE',
      color: 'BLACK',
      quantity: 1,
      price: 198,
      image: '/Gothic_Black_Star_Patchwork_Hoodie_Men_Clothing_Oversized_Loose_Fashion_Embroidered_Hooded_Pullover.jpg',
    },
    {
      id: 2,
      name: 'LOGO TEE WHITE',
      size: 'MEDIUM',
      color: 'WHITE',
      quantity: 2,
      price: 68,
      image: '/download_(11).jpg',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = deliveryMethod === 'express' ? 25 : 0;
  const discountAmount = appliedDiscount ? (subtotal * appliedDiscount.percentage) / 100 : 0;
  const total = subtotal + shipping - discountAmount;

  const handleApplyPromo = () => {
    setPromoError('');
    setAppliedDiscount(null);

    if (!promoCode.trim()) {
      setPromoError('Please enter a code');
      setTimeout(() => setPromoError(''), 3000);
      return;
    }

    const codes: DiscountCode[] = JSON.parse(localStorage.getItem('discountCodes') || '[]');
    const found = codes.find(c => c.code.toUpperCase() === promoCode.toUpperCase());

    if (!found) {
      setPromoError('Invalid code');
      setTimeout(() => setPromoError(''), 3000);
      return;
    }

    setAppliedDiscount({
      code: found.code,
      percentage: found.percentage,
      amount: discountAmount,
    });
    setPromoCode('');
  };

  const handlePlaceOrder = () => {
    if (!formData.firstName || !formData.email || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }

    const items: OrderItem[] = cartItems.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    const order: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      address: `${formData.address}, ${formData.city}, ${formData.country} ${formData.zip}`,
      items,
      totalPrice: total,
      discountCode: appliedDiscount?.code,
      discountAmount: appliedDiscount?.amount,
      orderDate: new Date().toISOString(),
    };

    const orders: Order[] = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    alert(`Order placed successfully! Order ID: ${order.id}`);
    onBack();
  };

  return (
    <div style={{ backgroundColor: '#1A1A1A', minHeight: '100vh' }}>
      <div className="pt-20 sm:pt-28 pb-16 sm:pb-32 px-4 sm:px-[6%]">
        <button
          onClick={onBack}
          className="mb-8 sm:mb-12 text-[11px] uppercase tracking-[0.2em] opacity-0 animate-card-stagger transition-button hover:opacity-60"
          style={{ fontWeight: 400, color: '#FFFFFF', animationFillMode: 'forwards' }}
        >
          Back
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-20">
          <h1
            className="uppercase opacity-0 animate-section-fade"
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              color: '#FFFFFF',
              animationDelay: '0.1s',
              animationFillMode: 'forwards',
            }}
          >
            CHECKOUT
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8 sm:gap-12 lg:gap-20">
          <div className="flex flex-col gap-16 opacity-0 animate-card-stagger" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <section>
              <h2
                className="uppercase mb-10"
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  color: '#FFFFFF',
                }}
              >
                INFORMATION
              </h2>

              <div className="mb-12">
                <p
                  className="uppercase mb-6"
                  style={{
                    fontSize: '10px',
                    fontWeight: 500,
                    letterSpacing: '0.2em',
                    color: '#FFFFFF',
                  }}
                >
                  PERSONAL INFORMATION
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                  <div>
                    <input
                      type="text"
                      placeholder="FIRST NAME"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full"
                      style={{
                        padding: '14px 0',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                      }}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="LAST NAME"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full"
                      style={{
                        padding: '14px 0',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <input
                      type="tel"
                      placeholder="PHONE NUMBER"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full"
                      style={{
                        padding: '14px 0',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                      }}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="EMAIL"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full"
                      style={{
                        padding: '14px 0',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                      }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <p
                  className="uppercase mb-6"
                  style={{
                    fontSize: '10px',
                    fontWeight: 500,
                    letterSpacing: '0.2em',
                    color: '#FFFFFF',
                  }}
                >
                  SHIPPING INFORMATION
                </p>

                <div className="flex flex-col gap-6">
                  <input
                    type="text"
                    placeholder="COUNTRY / REGION"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full"
                    style={{
                      padding: '14px 0',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      color: '#FFFFFF',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderBottom = '1px solid #1A1A1A';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderBottom = '1px solid rgba(26,26,26,0.2)';
                    }}
                  />
                  <input
                    type="text"
                    placeholder="CITY"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full"
                    style={{
                      padding: '14px 0',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      color: '#FFFFFF',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderBottom = '1px solid #1A1A1A';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderBottom = '1px solid rgba(26,26,26,0.2)';
                    }}
                  />
                  <input
                    type="text"
                    placeholder="ADDRESS"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full"
                    style={{
                      padding: '14px 0',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      color: '#FFFFFF',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderBottom = '1px solid #1A1A1A';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderBottom = '1px solid rgba(26,26,26,0.2)';
                    }}
                  />
                  <input
                    type="text"
                    placeholder="ZIP / POSTAL CODE"
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    className="w-full"
                    style={{
                      padding: '14px 0',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      color: '#FFFFFF',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderBottom = '1px solid #1A1A1A';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderBottom = '1px solid rgba(26,26,26,0.2)';
                    }}
                  />
                </div>
              </div>
            </section>

            <section>
              <h2
                className="uppercase mb-10"
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  color: '#FFFFFF',
                }}
              >
                DELIVERY
              </h2>

              <div className="flex flex-col">
                <button
                  onClick={() => setDeliveryMethod('standard')}
                  className="flex items-center justify-between py-6 hover:opacity-70 transition-opacity"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex-shrink-0"
                      style={{
                        width: '16px',
                        height: '16px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '50%',
                        position: 'relative',
                      }}
                    >
                      {deliveryMethod === 'standard' && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '3px',
                            left: '3px',
                            right: '3px',
                            bottom: '3px',
                            backgroundColor: '#FFFFFF',
                            borderRadius: '50%',
                          }}
                        />
                      )}
                    </div>
                    <span
                      style={{
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        color: '#FFFFFF',
                        fontWeight: 500,
                      }}
                    >
                      STANDARD DELIVERY
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: '#FFFFFF',
                    }}
                  >
                    FREE
                  </span>
                </button>

                <button
                  onClick={() => setDeliveryMethod('express')}
                  className="flex items-center justify-between py-6 hover:opacity-70 transition-opacity"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex-shrink-0"
                      style={{
                        width: '16px',
                        height: '16px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '50%',
                        position: 'relative',
                      }}
                    >
                      {deliveryMethod === 'express' && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '3px',
                            left: '3px',
                            right: '3px',
                            bottom: '3px',
                            backgroundColor: '#FFFFFF',
                            borderRadius: '50%',
                          }}
                        />
                      )}
                    </div>
                    <span
                      style={{
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        color: '#FFFFFF',
                        fontWeight: 500,
                      }}
                    >
                      EXPRESS SHIPPING
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: '#FFFFFF',
                    }}
                  >
                    +$25.00
                  </span>
                </button>
              </div>
            </section>

            <section>
              <h2
                className="uppercase mb-10"
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  color: '#FFFFFF',
                }}
              >
                PAYMENT
              </h2>

              <div className="flex flex-col mb-8">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className="flex items-center gap-4 py-6 hover:opacity-70 transition-opacity"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div
                    className="flex-shrink-0"
                    style={{
                      width: '16px',
                      height: '16px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '50%',
                      position: 'relative',
                    }}
                  >
                    {paymentMethod === 'card' && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '3px',
                          left: '3px',
                          right: '3px',
                          bottom: '3px',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '50%',
                        }}
                      />
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: '#FFFFFF',
                      fontWeight: 500,
                    }}
                  >
                    CREDIT CARD
                  </span>
                </button>

                <button
                  onClick={() => setPaymentMethod('paypal')}
                  className="flex items-center gap-4 py-6 hover:opacity-70 transition-opacity"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div
                    className="flex-shrink-0"
                    style={{
                      width: '16px',
                      height: '16px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '50%',
                      position: 'relative',
                    }}
                  >
                    {paymentMethod === 'paypal' && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '3px',
                          left: '3px',
                          right: '3px',
                          bottom: '3px',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '50%',
                        }}
                      />
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: '#FFFFFF',
                      fontWeight: 500,
                    }}
                  >
                    PAYPAL
                  </span>
                </button>

                <button
                  onClick={() => setPaymentMethod('apple')}
                  className="flex items-center gap-4 py-6 hover:opacity-70 transition-opacity"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div
                    className="flex-shrink-0"
                    style={{
                      width: '16px',
                      height: '16px',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '50%',
                      position: 'relative',
                    }}
                  >
                    {paymentMethod === 'apple' && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '3px',
                          left: '3px',
                          right: '3px',
                          bottom: '3px',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '50%',
                        }}
                      />
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: '#FFFFFF',
                      fontWeight: 500,
                    }}
                  >
                    APPLE PAY
                  </span>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="flex flex-col gap-6 mb-8">
                  <input
                    type="text"
                    placeholder="CARD NUMBER"
                    className="w-full"
                    style={{
                      padding: '14px 0',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      color: '#FFFFFF',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderBottom = '1px solid #1A1A1A';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderBottom = '1px solid rgba(26,26,26,0.2)';
                    }}
                  />
                  <input
                    type="text"
                    placeholder="CARDHOLDER NAME"
                    className="w-full"
                    style={{
                      padding: '14px 0',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      color: '#FFFFFF',
                      outline: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderBottom = '1px solid #1A1A1A';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderBottom = '1px solid rgba(26,26,26,0.2)';
                    }}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <input
                      type="text"
                      placeholder="EXPIRATION DATE (MM/YY)"
                      className="w-full"
                      style={{
                        padding: '14px 0',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                      }}
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="w-full"
                      style={{
                        padding: '14px 0',
                        border: 'none',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '12px',
                        letterSpacing: '0.05em',
                        backgroundColor: 'transparent',
                        color: '#FFFFFF',
                        outline: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.3)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                      }}
                    />
                  </div>
                </div>
              )}

              <button
                onClick={() => setAgreedToTerms(!agreedToTerms)}
                className="flex items-center gap-4 mb-10 hover:opacity-70 transition-opacity"
              >
                <div
                  className="flex-shrink-0"
                  style={{
                    width: '16px',
                    height: '16px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    position: 'relative',
                  }}
                >
                  {agreedToTerms && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '3px',
                        left: '3px',
                        right: '3px',
                        bottom: '3px',
                        backgroundColor: '#FFFFFF',
                        borderRadius: '50%',
                      }}
                    />
                  )}
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    color: '#FFFFFF',
                  }}
                >
                  I AGREE TO THE{' '}
                  <a href="#" style={{ textDecoration: 'none' }}>
                    TERMS AND CONDITIONS
                  </a>
                </span>
              </button>

              <button
                onClick={handlePlaceOrder}
                disabled={!agreedToTerms}
                className="w-full transition-opacity"
                style={{
                  padding: '18px 0',
                  backgroundColor: agreedToTerms ? '#FFFFFF' : 'rgb(255,255,255)',
                  color: '#1A1A1A',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  cursor: agreedToTerms ? 'pointer' : 'not-allowed',
                  opacity: agreedToTerms ? 1 : 0.5,
                }}
                onMouseEnter={(e) => {
                  if (agreedToTerms) {
                    e.currentTarget.style.opacity = '0.85';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = agreedToTerms ? '1' : '0.5';
                }}
              >
                PAY AND PLACE ORDER
              </button>
            </section>
          </div>

          <div className="opacity-0 animate-card-stagger lg:sticky lg:top-28 lg:self-start" style={{ animationDelay: '0.25s', animationFillMode: 'forwards' }}>
            <h3
              className="uppercase mb-10"
              style={{
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: '#FFFFFF',
              }}
            >
              SHOPPING BAG ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
            </h3>

            <div className="flex flex-col mb-8">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-6"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-24 sm:w-20 sm:h-28 object-cover flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          letterSpacing: '0.05em',
                          color: '#FFFFFF',
                          marginBottom: '4px',
                        }}
                      >
                        {item.name}
                      </p>
                      <p
                        style={{
                          fontSize: '10px',
                          letterSpacing: '0.05em',
                          color: '#FFFFFF',
                        }}
                      >
                        SIZE: {item.size}
                      </p>
                      <p
                        style={{
                          fontSize: '10px',
                          letterSpacing: '0.05em',
                          color: '#FFFFFF',
                        }}
                      >
                        COLOR: {item.color}
                      </p>
                      <p
                        style={{
                          fontSize: '10px',
                          letterSpacing: '0.05em',
                          color: '#FFFFFF',
                        }}
                      >
                        QTY: {item.quantity}
                      </p>
                    </div>
                    <p
                      style={{
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        color: '#FFFFFF',
                      }}
                    >
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-8">
              {appliedDiscount && (
                <div className="mb-3 p-3 bg-green-900/30 border border-green-600 rounded">
                  <p className="text-green-400 text-xs font-semibold">Code applied: {appliedDiscount.code} (-{appliedDiscount.percentage}%)</p>
                </div>
              )}
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="PROMO CODE"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value);
                    setPromoError('');
                  }}
                  disabled={!!appliedDiscount}
                  className="flex-1"
                  style={{
                    padding: '10px 12px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    backgroundColor: 'transparent',
                    color: '#FFFFFF',
                    outline: 'none',
                    opacity: appliedDiscount ? 0.5 : 1,
                  }}
                />
                <button
                  onClick={appliedDiscount ? () => {
                    setAppliedDiscount(null);
                    setPromoCode('');
                    setPromoError('');
                  } : handleApplyPromo}
                  className="hover:opacity-70 transition-opacity"
                  style={{
                    padding: '10px 20px',
                    border: '1px solid #1A1A1A',
                    backgroundColor: '#FFFFFF',
                    color: '#1A1A1A',
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                  }}
                >
                  {appliedDiscount ? 'REMOVE' : 'APPLY'}
                </button>
              </div>
              {promoError && (
                <p className="text-red-400 text-xs mt-2">{promoError}</p>
              )}
            </div>

            <div
              className="flex flex-col gap-4 pb-6 mb-6"
              style={{
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div className="flex justify-between">
                <span
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    color: '#FFFFFF',
                  }}
                >
                  SHIPPING
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    color: '#FFFFFF',
                  }}
                >
                  ${shipping.toFixed(2)}
                </span>
              </div>
              {appliedDiscount && (
                <div className="flex justify-between">
                  <span
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.05em',
                      color: '#10B981',
                    }}
                  >
                    DISCOUNT
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      letterSpacing: '0.05em',
                      color: '#10B981',
                    }}
                  >
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    color: '#FFFFFF',
                  }}
                >
                  SUBTOTAL
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.05em',
                    color: '#FFFFFF',
                  }}
                >
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-end">
              <span
                style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#FFFFFF',
                }}
              >
                TOTAL
              </span>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: '#FFFFFF',
                }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
