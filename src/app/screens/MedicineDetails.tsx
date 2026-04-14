import { useNavigate, useParams } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, MapPin, Phone, Clock, AlertCircle, ShoppingCart } from "lucide-react";

export function MedicineDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const medicine = {
    id,
    name: "Paracetamol 500mg",
    generic: "Acetaminophen",
    manufacturer: "GlaxoSmithKline",
    category: "Pain Relief",
    price: 15,
    mrp: 20,
    inStock: true,
    quantity: 48,
    expiry: "Dec 2026",
    prescription: false,
    pharmacy: {
      name: "MedPlus Pharmacy",
      distance: "0.5 km",
      phone: "+91 98765 43210",
      hours: "8:00 AM - 10:00 PM",
    },
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-24">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-6 px-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95 mb-6"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-white mb-2">{medicine.name}</h1>
          <p className="text-gray-400 mb-1">{medicine.generic}</p>
          <p className="text-sm text-gray-500">{medicine.manufacturer}</p>
        </motion.div>
      </div>

      <div className="px-6 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Price</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-emerald-400">₹{medicine.price}</span>
                <span className="text-sm text-gray-500 line-through">₹{medicine.mrp}</span>
                <span className="text-sm text-emerald-400 font-medium">
                  {Math.round(((medicine.mrp - medicine.price) / medicine.mrp) * 100)}% off
                </span>
              </div>
            </div>
            <div
              className={`px-4 py-2 rounded-xl font-medium ${
                medicine.inStock
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-red-500/10 text-red-500"
              }`}
            >
              {medicine.inStock ? "In Stock" : "Out of Stock"}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-xs text-gray-400 mb-1">Quantity</p>
              <p className="text-sm font-semibold text-white">{medicine.quantity} tablets</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Expiry</p>
              <p className="text-sm font-semibold text-white">{medicine.expiry}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Prescription</p>
              <p className="text-sm font-semibold text-white">{medicine.prescription ? "Required" : "Not Required"}</p>
            </div>
          </div>
        </motion.div>

        {!medicine.prescription && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-4 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-purple-300 mb-1">No Prescription Required</p>
              <p className="text-xs text-purple-400/80">This medicine can be purchased over the counter</p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
        >
          <h3 className="font-semibold text-white mb-4">Pharmacy Information</h3>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-500/10 p-2.5 rounded-xl">
                <MapPin className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="font-medium text-white">{medicine.pharmacy.name}</p>
                <p className="text-sm text-gray-400">{medicine.pharmacy.distance} away</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 p-2.5 rounded-xl">
                <Clock className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="font-medium text-white">Open Now</p>
                <p className="text-sm text-gray-400">{medicine.pharmacy.hours}</p>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/10 py-3 rounded-xl text-white font-medium hover:bg-white/10 transition-all active:scale-95">
              <Phone className="w-5 h-5" />
              Call Pharmacy
            </button>
          </div>
        </motion.div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#1F2937]/80 backdrop-blur-xl border-t border-white/10 p-6">
        <button
          onClick={() => navigate("/cart")}
          className="w-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-6 h-6" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
