import { useNavigate, useSearchParams } from "react-router";
import { motion } from "motion/react";
import { CheckCircle2, Package } from "lucide-react";

export function OrderSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order_id") || "N/A";
  const total = searchParams.get("total") || "0";

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-[120px]" />
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 text-center max-w-md w-full">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="relative inline-flex mb-6">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full blur-2xl opacity-50 animate-pulse" />
          <div className="relative bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 rounded-full">
            <CheckCircle2 className="w-20 h-20 text-white" strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="text-3xl font-bold text-white mb-3">Order Confirmed!</h1>
          <p className="text-gray-400 mb-8">Your medicines will be delivered soon</p>

          <div className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <p className="text-sm text-gray-400 mb-2">Order ID</p>
            <p className="text-2xl font-bold text-white mb-4">#{orderId}</p>
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Total Amount</span>
                <span className="text-white font-semibold">₹{total}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Estimated Delivery</span>
                <span className="text-emerald-400 font-semibold">60 mins</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button onClick={() => navigate(`/order-tracking/${orderId}`)}
              className="w-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              <Package className="w-5 h-5" />
              Track Order
            </button>
            <button onClick={() => navigate("/home")}
              className="w-full border border-white/20 text-white py-4 rounded-2xl font-semibold hover:bg-white/5 transition-all active:scale-[0.98]">
              Back to Home
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}