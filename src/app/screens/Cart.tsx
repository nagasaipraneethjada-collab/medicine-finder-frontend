import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../CartContext";

export function Cart() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, total } = useCart();
  const delivery = 0;

  return (
    <div className="min-h-screen bg-[#0F172A] pb-32">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-6 px-6">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Cart</h1>
        </div>
      </div>

      <div className="px-6">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 mb-4">Your cart is empty</p>
            <button onClick={() => navigate("/home")}
              className="bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 px-6 py-3 rounded-xl text-white font-semibold hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95">
              Browse Medicines
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }} className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-400 mb-3">{item.pharmacy}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-emerald-400">₹{item.price}</span>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-white/10 rounded-lg transition-all active:scale-90">
                            <Minus className="w-4 h-4 text-white" />
                          </button>
                          <span className="w-8 text-center font-semibold text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-white/10 rounded-lg transition-all active:scale-90">
                            <Plus className="w-4 h-4 text-white" />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-all active:scale-90">
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-[#1F2937]/95 backdrop-blur-xl border-t border-white/10 p-6">
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-gray-400">
              <span>Subtotal</span><span>₹{total}</span>
            </div>
            <div className="flex items-center justify-between text-gray-400">
              <span>Delivery</span>
              <span className="text-emerald-400">{delivery === 0 ? "Free" : `₹${delivery}`}</span>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between text-white">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">₹{total}</span>
            </div>
          </div>
          <button onClick={() => navigate("/order")}
            className="w-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all active:scale-[0.98]">
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}