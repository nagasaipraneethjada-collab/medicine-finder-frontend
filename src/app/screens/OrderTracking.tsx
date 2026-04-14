import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Package, Truck, MapPin } from "lucide-react";

const stages = [
  { id: 1, label: "Order Confirmed", time: "2:30 PM", icon: CheckCircle2, completed: true },
  { id: 2, label: "Preparing Order", time: "2:45 PM", icon: Package, completed: true },
  { id: 3, label: "Out for Delivery", time: "3:15 PM", icon: Truck, completed: true },
  { id: 4, label: "Delivered", time: "Expected 3:30 PM", icon: MapPin, completed: false },
];

export function OrderTracking() {
  const navigate = useNavigate();
  const { orderId } = useParams();

  return (
    <div className="min-h-screen bg-[#0F172A] pb-6">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-6 px-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/home")}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">Track Order</h1>
            <p className="text-sm text-gray-400">{orderId}</p>
          </div>
        </div>
      </div>

      <div className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Estimated Delivery</p>
              <p className="text-xl font-bold text-white">3:30 PM</p>
            </div>
            <div className="bg-emerald-500/10 px-4 py-2 rounded-xl">
              <p className="text-emerald-400 font-semibold">On the way</p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
            <div className="bg-cyan-500/10 p-3 rounded-xl">
              <Truck className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="font-medium text-white">Your order is on the way</p>
              <p className="text-sm text-gray-400">MedPlus Pharmacy • 0.5 km away</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
        >
          <h3 className="font-semibold text-white mb-6">Order Timeline</h3>

          <div className="relative">
            {stages.map((stage, i) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex items-start gap-4 pb-8 last:pb-0"
                >
                  {i < stages.length - 1 && (
                    <div
                      className={`absolute left-5 top-12 w-0.5 h-full -translate-x-1/2 ${
                        stage.completed ? "bg-gradient-to-b from-cyan-500 to-emerald-500" : "bg-white/10"
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      stage.completed
                        ? "bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                        : "bg-white/5 border border-white/10"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${stage.completed ? "text-white" : "text-gray-400"}`} />
                  </div>

                  <div className="flex-1 pt-1">
                    <p className={`font-semibold mb-1 ${stage.completed ? "text-white" : "text-gray-400"}`}>
                      {stage.label}
                    </p>
                    <p className={`text-sm ${stage.completed ? "text-gray-400" : "text-gray-500"}`}>
                      {stage.time}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 bg-purple-500/10 border border-purple-500/30 rounded-2xl p-4"
        >
          <p className="text-sm text-purple-300">
            Please keep your prescription ready if required
          </p>
        </motion.div>
      </div>
    </div>
  );
}
