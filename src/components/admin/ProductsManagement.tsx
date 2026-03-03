import { useState, useEffect } from 'react';
import { Product, DiscountCode } from '../../types/product';
import AddProductModal from './modals/AddProductModal';
import AddCodeModal from './modals/AddCodeModal';
import { Trash2 } from 'lucide-react';

export default function ProductsManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [codes, setCodes] = useState<DiscountCode[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddCode, setShowAddCode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('adminProducts');
    if (stored) {
      setProducts(JSON.parse(stored));
    }
    const storedCodes = localStorage.getItem('discountCodes');
    if (storedCodes) {
      setCodes(JSON.parse(storedCodes));
    }
  }, []);

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Math.max(...products.map(p => p.id), 0) + 1,
    };
    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem('adminProducts', JSON.stringify(updated));
    setShowAddProduct(false);
  };

  const handleDeleteProduct = (id: number) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('adminProducts', JSON.stringify(updated));
  };

  const handleAddCode = (code: Omit<DiscountCode, 'id' | 'createdAt'>) => {
    const newCode: DiscountCode = {
      ...code,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    const updated = [...codes, newCode];
    setCodes(updated);
    localStorage.setItem('discountCodes', JSON.stringify(updated));
    setShowAddCode(false);
  };

  const handleDeleteCode = (id: string) => {
    const updated = codes.filter(c => c.id !== id);
    setCodes(updated);
    localStorage.setItem('discountCodes', JSON.stringify(updated));
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-zinc-800">Manage All Your Products</h2>
          <div className="flex gap-3">
            <button
              onClick={() => setShowAddProduct(true)}
              className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
            >
              Add New Product
            </button>
            <button
              onClick={() => setShowAddCode(true)}
              className="px-6 py-2 bg-zinc-800 text-white font-semibold rounded-lg hover:bg-zinc-700 transition"
            >
              Add Code
            </button>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Images</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Drop</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Action</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-white">
                    No products added yet
                  </td>
                </tr>
              ) : (
                products.map(product => (
                  <tr key={product.id} className="border-t border-zinc-800 hover:bg-zinc-800/50">
                    <td className="px-6 py-4 text-sm text-gray-200">{product.images.length} images</td>
                    <td className="px-6 py-4 text-sm text-gray-200">{product.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-200">{product.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-200">${product.price}</td>
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={product.isDrop || false}
                        onChange={() => {
                          const updated = products.map(p =>
                            p.id === product.id ? { ...p, isDrop: !p.isDrop } : p
                          );
                          setProducts(updated);
                          localStorage.setItem('adminProducts', JSON.stringify(updated));
                        }}
                        className="w-4 h-4 rounded cursor-pointer"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-400 hover:text-red-300 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-zinc-800 mb-4">Discount Codes</h3>
        <div className="bg-zinc-900 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Code</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Discount %</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Created</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-white">Action</th>
              </tr>
            </thead>
            <tbody>
              {codes.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-white">
                    No discount codes yet
                  </td>
                </tr>
              ) : (
                codes.map(code => (
                  <tr key={code.id} className="border-t border-zinc-800 hover:bg-zinc-800/50">
                    <td className="px-6 py-4 text-sm font-mono text-white">{code.code.toUpperCase()}</td>
                    <td className="px-6 py-4 text-sm text-white">{code.percentage}%</td>
                    <td className="px-6 py-4 text-sm text-white">
                      {new Date(code.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDeleteCode(code.id)}
                        className="text-red-400 hover:text-red-300 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAddProduct && (
        <AddProductModal
          onClose={() => setShowAddProduct(false)}
          onSubmit={handleAddProduct}
        />
      )}

      {showAddCode && (
        <AddCodeModal
          onClose={() => setShowAddCode(false)}
          onSubmit={handleAddCode}
        />
      )}
    </div>
  );
}
