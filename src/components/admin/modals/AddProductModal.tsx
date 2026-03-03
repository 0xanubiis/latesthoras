import { useState, useRef } from 'react';
import { Product } from '../../../types/product';
import { X, Upload } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSubmit: (product: Omit<Product, 'id'>) => void;
}

export default function AddProductModal({ onClose, onSubmit }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Hoodies');
  const [price, setPrice] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isDrop, setIsDrop] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => [...prev, event.target.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !price || images.length === 0) {
      alert('Please fill all required fields and add at least one image');
      return;
    }

    const product: Omit<Product, 'id'> = {
      name,
      description,
      category,
      price,
      image: images[0],
      images,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: [],
      details: [],
      isDrop,
    };

    onSubmit(product);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-backdrop-fade">
      <div className="bg-zinc-900 rounded-lg max-w-2xl w-full max-h-[100vh] overflow-y-auto animate-modal-scale">
        <div className="flex justify-between items-center p-6 border-b border-zinc-800 sticky top-0 bg-zinc-900">
          <h2 className="text-2xl font-bold text-white">Add New Product</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-micro active:scale-[0.96]"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'rotate(90deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'rotate(0deg)';
            }}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Product Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter product description"
              rows={4}
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-600"
              >
                <option>Hoodies</option>
                <option>Tracksuits</option>
                <option>Pants</option>
                <option>Jackets</option>
                <option>Accessories</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-3">
              Product Images (Drag & Drop) *
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.style.borderColor = '#fff';
              }}
              onDragLeave={(e) => {
                e.currentTarget.style.borderColor = '#4b5563';
              }}
              onDrop={(e) => {
                e.preventDefault();
                const files = e.dataTransfer.files;
                if (files) {
                  Array.from(files).forEach(file => {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      if (event.target?.result) {
                        setImages(prev => [...prev, event.target.result as string]);
                      }
                    };
                    reader.readAsDataURL(file);
                  });
                }
              }}
              className="border-2 border-dashed border-zinc-700 rounded-lg p-6 text-center cursor-pointer transition hover:border-zinc-600"
            >
              <Upload className="mx-auto mb-3 text-white" size={32} />
              <p className="text-white font-semibold mb-1">Drag and drop images here</p>
              <p className="text-white text-sm">or click to select files</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {images.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                Selected Images ({images.length})
              </label>
              <div className="grid grid-cols-3 gap-3">
                {images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img
                      src={img}
                      alt={`Preview ${idx}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isDrop"
              checked={isDrop}
              onChange={(e) => setIsDrop(e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <label htmlFor="isDrop" className="text-sm font-semibold text-white cursor-pointer">
              Mark as Drop
            </label>
          </div>

          <div className="flex gap-3 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-zinc-800 text-white font-semibold rounded-lg hover:bg-zinc-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
            >
              Create Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
