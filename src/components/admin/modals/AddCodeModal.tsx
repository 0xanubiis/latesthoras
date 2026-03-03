import { useState } from 'react';
import { DiscountCode } from '../../../types/product';
import { X } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSubmit: (code: Omit<DiscountCode, 'id' | 'createdAt'>) => void;
}

export default function AddCodeModal({ onClose, onSubmit }: Props) {
  const [code, setCode] = useState('');
  const [percentage, setPercentage] = useState('10');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!code || !percentage) {
      alert('Please fill all fields');
      return;
    }

    onSubmit({
      code: code.toUpperCase(),
      percentage: parseInt(percentage),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-backdrop-fade">
      <div className="bg-zinc-900 rounded-lg max-w-md w-full animate-modal-scale">
        <div className="flex justify-between items-center p-6 border-b border-zinc-800">
          <h2 className="text-2xl font-bold text-white">Add Discount Code</h2>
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
              Promo Code *
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g., SUMMER20"
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gray-600 font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Discount Percentage (%) *
            </label>
            <select
              value={percentage}
              onChange={(e) => setPercentage(e.target.value)}
              className="w-full px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-zinc-600"
            >
              <option value="5">5%</option>
              <option value="10">10%</option>
              <option value="15">15%</option>
              <option value="20">20%</option>
              <option value="25">25%</option>
              <option value="30">30%</option>
              <option value="40">40%</option>
              <option value="50">50%</option>
            </select>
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
              Save Code
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
