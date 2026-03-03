import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  MoreVertical,
  TrendingUp,
  Circle
} from 'lucide-react';
import ProductsManagement from './admin/ProductsManagement';
import OrdersManagement from './admin/OrdersManagement';

interface Props {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: Props) {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Orders', value: '1,248', subtext: 'Active this month' },
    { label: 'Total Users', value: '3,592', subtext: 'Registered users' },
    { label: 'Total Revenue', value: '$84,320', subtext: 'This month' },
    { label: 'Products Sold', value: '2,740', subtext: 'Units sold' },
  ];

  const quickStats = [
    { icon: '📦', value: '26', label: 'Products to ship' },
    { icon: '⏱️', value: '14', label: 'Pending orders' },
    { icon: '📊', value: '11', label: 'Low stock alerts' },
  ];

  const lastProducts = [
    { name: 'Structure Hoodie', status: 'In Stock', description: 'Premium heavyweight hoodie with embroidered details', statusColor: 'bg-green-500' },
    { name: 'Logo Tee Collection', status: 'In Stock', description: 'Essential graphic tees in multiple colorways', statusColor: 'bg-green-500' },
    { name: 'Cargo Pants', status: 'Low Stock', description: 'Street-ready cargo design with utility pockets', statusColor: 'bg-yellow-500' },
  ];

  const wishlistedProducts = [
    { name: 'Black Oversized Hoodie', wishlists: 842, image: '/Gothic_Black_Star_Patchwork_Hoodie_Men_Clothing_Oversized_Loose_Fashion_Embroidered_Hooded_Pullover.jpg' },
    { name: 'Street Cargo Pants', wishlists: 731, image: '/download_(10).jpg' },
    { name: 'Minimal Graphic Tee', wishlists: 689, image: '/download_(11).jpg' },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row animate-dashboard-fade" style={{ backgroundColor: '#E8E9EC' }}>
      <aside
        className="w-full lg:w-[200px] lg:m-6 rounded-none lg:rounded-[24px] flex flex-row lg:flex-col animate-sidebar-slide overflow-x-auto"
        style={{
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div className="p-4 lg:p-6 lg:pb-8 flex-shrink-0">
          <h1
            className="text-[18px] lg:text-[20px] font-bold tracking-tight whitespace-nowrap"
            style={{ color: '#1A1A1A' }}
          >
            HORAS
          </h1>
        </div>

        <nav className="flex-1 px-4 flex lg:flex-col lg:space-y-1 gap-2 lg:gap-0 overflow-x-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="w-auto lg:w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-sidebar active:scale-[0.98] whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'dashboard' ? '#2D2D2D' : 'transparent',
              color: activeTab === 'dashboard' ? '#FFFFFF' : '#6B7280',
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'dashboard') {
                e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)';
              }
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'dashboard') {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(0)';
            }}
          >
            <LayoutDashboard size={18} strokeWidth={1.5} style={{ transition: 'transform 0.2s ease' }} />
            <span className="text-[13px] font-medium">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className="w-auto lg:w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-sidebar active:scale-[0.98] whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'products' ? '#2D2D2D' : 'transparent',
              color: activeTab === 'products' ? '#FFFFFF' : '#6B7280',
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'products') {
                e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)';
              }
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'products') {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(0)';
            }}
          >
            <Package size={18} strokeWidth={1.5} style={{ transition: 'transform 0.2s ease' }} />
            <span className="text-[13px] font-medium">Products</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className="w-auto lg:w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-sidebar active:scale-[0.98] whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'orders' ? '#2D2D2D' : 'transparent',
              color: activeTab === 'orders' ? '#FFFFFF' : '#6B7280',
            }}
            onMouseEnter={(e) => {
              if (activeTab !== 'orders') {
                e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)';
              }
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              if (activeTab !== 'orders') {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(0)';
            }}
          >
            <ShoppingCart size={18} strokeWidth={1.5} style={{ transition: 'transform 0.2s ease' }} />
            <span className="text-[13px] font-medium">Orders</span>
          </button>
        </nav>

        <div className="px-4 pb-4 space-y-1">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-sidebar hover:bg-red-50 active:scale-[0.98]"
            style={{ color: '#6B7280' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.05)';
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              const icon = e.currentTarget.querySelector('svg') as SVGElement;
              if (icon) icon.style.transform = 'translateX(0)';
            }}
          >
            <LogOut size={18} strokeWidth={1.5} style={{ transition: 'transform 0.2s ease' }} />
            <span className="text-[13px] font-medium">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 py-6 pr-6 overflow-auto">
        <header className="flex items-center justify-between mb-8">
          <h2 className="text-[28px] font-semibold" style={{ color: '#1A1A1A' }}>
            {activeTab === 'dashboard' && 'Hi, Horas!'}
            {activeTab === 'products' && 'Products Management'}
            {activeTab === 'orders' && 'Orders Management'}
          </h2>

          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            <span className="text-white text-[14px] font-semibold">H</span>
          </div>
        </header>

        {activeTab === 'products' && <ProductsManagement />}

        {activeTab === 'orders' && <OrdersManagement />}

        {activeTab === 'dashboard' && <>
        <div className="grid grid-cols-3 gap-6 mb-6 animate-dashboard-fade">
          <div
            className="col-span-1 rounded-[20px] p-6"
            style={{
              background: 'rgba(45, 45, 45, 1)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[15px] font-semibold" style={{ color: '#FFFFFF' }}>
                Overall Information
              </h3>
              <button className="text-white/60 hover:text-white/80">
                <MoreVertical size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((stat, i) => (
                <div key={i}>
                  <p className="text-[24px] font-bold mb-1" style={{ color: '#FFFFFF' }}>
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-medium mb-0.5" style={{ color: '#FFFFFF', opacity: 0.9 }}>
                    {stat.label}
                  </p>
                  <p className="text-[10px]" style={{ color: '#FFFFFF', opacity: 0.5 }}>
                    {stat.subtext}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {quickStats.map((item, i) => (
                <div
                  key={i}
                  className="rounded-[16px] p-4 text-center"
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <div className="text-[24px] mb-2">{item.icon}</div>
                  <p className="text-[20px] font-bold mb-1" style={{ color: '#FFFFFF' }}>
                    {item.value}
                  </p>
                  <p className="text-[9px]" style={{ color: '#FFFFFF', opacity: 0.6 }}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="col-span-1 rounded-[20px] p-6"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[15px] font-semibold" style={{ color: '#1A1A1A' }}>
                Weekly progress
              </h3>
              <button style={{ color: '#6B7280' }}>
                <MoreVertical size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="h-[180px] flex items-end justify-between gap-2 mb-4">
              {[30, 50, 40, 70, 60, 80, 75].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end">
                  <div
                    className="w-full rounded-t-lg transition-all"
                    style={{
                      height: `${height}%`,
                      background: i === 5 ? 'linear-gradient(180deg, #2D2D2D 0%, #1A1A1A 100%)' : 'rgba(0, 0, 0, 0.06)',
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[10px]" style={{ color: '#9CA3AF' }}>
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <span key={i} className="flex-1 text-center">
                  {day}
                </span>
              ))}
            </div>
          </div>

          <div
            className="col-span-1 rounded-[20px] p-6"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[15px] font-semibold" style={{ color: '#1A1A1A' }}>
                Month progress
              </h3>
              <button style={{ color: '#6B7280' }}>
                <TrendingUp size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex items-center justify-center mb-4">
              <div className="relative w-[140px] h-[140px]">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="70"
                    cy="70"
                    r="60"
                    stroke="rgba(0, 0, 0, 0.06)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r="60"
                    stroke="#2D2D2D"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="377"
                    strokeDashoffset="94"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <p className="text-[32px] font-bold" style={{ color: '#1A1A1A' }}>
                    120%
                  </p>
                  <p className="text-[10px]" style={{ color: '#9CA3AF' }}>
                    compared to last month
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { label: 'Revenue', color: '#2D2D2D' },
                { label: 'Orders', color: '#6B7280' },
                { label: 'Users', color: '#9CA3AF' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[11px]" style={{ color: '#6B7280' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div
            className="rounded-[20px] p-6"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
            }}
          >
            <h3 className="text-[15px] font-semibold mb-4" style={{ color: '#1A1A1A' }}>
              Total Revenue
            </h3>

            <div className="flex items-baseline gap-3 mb-4">
              <p className="text-[36px] font-bold" style={{ color: '#1A1A1A' }}>
                $84,320
              </p>
              <span
                className="text-[13px] font-medium px-2 py-1 rounded-lg"
                style={{ backgroundColor: '#10B981', color: '#FFFFFF' }}
              >
                +12%
              </span>
            </div>

            <p className="text-[13px] leading-relaxed" style={{ color: '#6B7280' }}>
              Revenue growth remains consistent this month, driven by increased order volume and strong customer retention across key products.
            </p>
          </div>

          <div
            className="rounded-[20px] p-6"
            style={{
              background: 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
            }}
          >
            <h3 className="text-[15px] font-semibold mb-6" style={{ color: '#1A1A1A' }}>
              Most Wishlisted Products
            </h3>

            <div className="space-y-4">
              {wishlistedProducts.map((product, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0"
                    style={{ backgroundColor: '#E8E9EC' }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-medium mb-0.5" style={{ color: '#1A1A1A' }}>
                      {product.name}
                    </p>
                    <p className="text-[11px]" style={{ color: '#9CA3AF' }}>
                      {product.wishlists} wishlists
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="rounded-[20px] p-6"
          style={{
            background: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
          }}
        >
          <h3 className="text-[15px] font-semibold mb-6" style={{ color: '#1A1A1A' }}>
            Last Products
          </h3>

          <div className="grid grid-cols-3 gap-4">
            {lastProducts.map((product, i) => (
              <div
                key={i}
                className="rounded-[16px] p-5"
                style={{
                  background: 'rgba(45, 45, 45, 1)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >

                <p className="text-[12px] mb-4" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                  {product.description}
                </p>

                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${product.statusColor}`}
                  />
                  <span className="text-[11px]" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    {product.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </>}
      </main>
    </div>
  );
}
