import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Package, Check } from "lucide-react";
import { useCart } from "../CartContext";
import { useAuth } from "../AuthContext";

const steps = ["Address", "Order Type", "Confirmation"];

export function OrderFlow() {
  const navigate = useNavigate();
  const { items, total } = useCart();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [orderType, setOrderType] = useState<"delivery" | "pickup">("delivery");
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleContinue = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setLoading(true);
      try {
        const res = await fetch("http://127.0.0.1:5000/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: user?.user_id || 1,
            pharmacy_id: 1,
            order_type: orderType,
            delivery_address: address,
            items: items.map(i => ({ medicine_id: i.id, quantity: i.quantity }))
          })
        });
        const data = await res.json();
        if (res.ok) {
          navigate(`/order-success?order_id=${data.order_id}&total=${data.total}`);
        }
      } catch {
        console.error("Order failed");
      }
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-32">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-6 px-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate(-1)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Place Order</h1>
        </div>

        <div className="flex items-center justify-between">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  i <= currentStep
                    ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    : "bg-white/5 border border-white/10 text-gray-400"
                }`}>
                  {i < currentStep ? <Check className="w-5 h-5" /> : i + 1}
                </div>
                <p className={`text-xs mt-2 ${i <= currentStep ? "text-white" : "text-gray-500"}`}>{step}</p>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 flex-1 mx-2 transition-all ${
                  i < currentStep ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500" : "bg-white/10"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 mt-6">
        {currentStep === 0 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
            <h3 className="font-semibold text-white mb-4">Delivery Address</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Full Name</label>
                <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Address</label>
                <textarea placeholder="Building, Street, Area" rows={3} value={address} onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none resize-none" />
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3">
            <button onClick={() => setOrderType("delivery")}
              className={`w-full bg-[#111827]/40 backdrop-blur-xl border rounded-2xl p-5 transition-all active:scale-[0.98] ${
                orderType === "delivery" ? "border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)]" : "border-white/10"}`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${orderType === "delivery" ? "bg-cyan-500/10" : "bg-white/5"}`}>
                  <Package className={`w-6 h-6 ${orderType === "delivery" ? "text-cyan-400" : "text-gray-400"}`} />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-semibold text-white mb-1">Home Delivery</h3>
                  <p className="text-sm text-gray-400">Get medicines delivered to your doorstep</p>
                  <p className="text-xs text-emerald-400 mt-2 font-medium">Free delivery</p>
                </div>
                {orderType === "delivery" && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </button>

            <button onClick={() => setOrderType("pickup")}
              className={`w-full bg-[#111827]/40 backdrop-blur-xl border rounded-2xl p-5 transition-all active:scale-[0.98] ${
                orderType === "pickup" ? "border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)]" : "border-white/10"}`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${orderType === "pickup" ? "bg-cyan-500/10" : "bg-white/5"}`}>
                  <MapPin className={`w-6 h-6 ${orderType === "pickup" ? "text-cyan-400" : "text-gray-400"}`} />
                </div>
                <div className="text-left flex-1">
                  <h3 className="font-semibold text-white mb-1">Store Pickup</h3>
                  <p className="text-sm text-gray-400">Pickup from nearest pharmacy</p>
                  <p className="text-xs text-gray-500 mt-2">Ready in 30 mins</p>
                </div>
                {orderType === "pickup" && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </button>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <div className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="font-semibold text-white mb-3">Order Summary</h3>
              <div className="space-y-2">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-400">{item.name} x{item.quantity}</span>
                    <span className="text-white">₹{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Delivery</span>
                  <span className="text-emerald-400">Free</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between">
                  <span className="font-semibold text-white">Total</span>
                  <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">₹{total}</span>
                </div>
              </div>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4">
              <p className="text-sm text-emerald-300">
                Your order will be {orderType === "delivery" ? "delivered" : "ready for pickup"} within 60 minutes
              </p>
            </div>
          </motion.div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#1F2937]/95 backdrop-blur-xl border-t border-white/10 p-6">
        <button onClick={handleContinue} disabled={loading}
          className="w-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all active:scale-[0.98] disabled:opacity-50">
          {loading ? "Placing Order..." : currentStep < steps.length - 1 ? "Continue" : "Confirm Order"}
        </button>
      </div>
    </div>
  );
}