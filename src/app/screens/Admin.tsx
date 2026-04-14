import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Plus, Pencil, Trash2, Package, Users, ShoppingBag, X, Check } from "lucide-react";
import { useAuth } from "../AuthContext";

export function Admin() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("medicines");
  const [medicines, setMedicines] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [pharmacies, setPharmacies] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<any>(null);
  const [newMedicine, setNewMedicine] = useState({
    name: "", generic_name: "", category: "", manufacturer: "", price: "", stock_qty: "", pharmacy_id: 1
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [medRes, ordRes, usrRes, phrRes] = await Promise.all([
        fetch("http://127.0.0.1:5000/admin/medicines"),
        fetch("http://127.0.0.1:5000/admin/orders"),
        fetch("http://127.0.0.1:5000/admin/users"),
        fetch("http://127.0.0.1:5000/admin/pharmacies"),
      ]);
      setMedicines(await medRes.json());
      setOrders(await ordRes.json());
      setUsers(await usrRes.json());
      setPharmacies(await phrRes.json());
    } catch (e) {
      console.error("Failed to fetch admin data");
    }
  };

  const addMedicine = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/admin/medicines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newMedicine, price: Number(newMedicine.price), stock_qty: Number(newMedicine.stock_qty) })
      });
      if (res.ok) {
        setShowAddForm(false);
        setNewMedicine({ name: "", generic_name: "", category: "", manufacturer: "", price: "", stock_qty: "", pharmacy_id: 1 });
        fetchAll();
      }
    } catch (e) {
      console.error("Failed to add medicine");
    }
  };

  const updateMedicine = async (medicine: any) => {
    try {
      const res = await fetch(`http://127.0.0.1:5000/admin/medicines/${medicine.medicine_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: medicine.name, price: medicine.price, stock_qty: medicine.stock_qty })
      });
      if (res.ok) {
        setEditingMedicine(null);
        fetchAll();
      }
    } catch (e) {
      console.error("Failed to update medicine");
    }
  };

  const deleteMedicine = async (id: number) => {
    if (!confirm("Delete this medicine?")) return;
    try {
      await fetch(`http://127.0.0.1:5000/admin/medicines/${id}`, { method: "DELETE" });
      fetchAll();
    } catch (e) {
      console.error("Failed to delete medicine");
    }
  };

  const tabs = [
    { id: "medicines", label: "Medicines", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "users", label: "Users", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] pb-6">
      <div className="bg-gradient-to-b from-[#1F2937] to-[#0F172A] pt-6 pb-6 px-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/home")}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Medicines", value: medicines.length, color: "text-cyan-400" },
            { label: "Orders", value: orders.length, color: "text-emerald-400" },
            { label: "Users", value: users.length, color: "text-purple-400" },
          ].map((stat, i) => (
            <div key={i} className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white"
                    : "bg-white/5 border border-white/10 text-gray-400"
                }`}>
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-6">
        {/* Medicines Tab */}
        {activeTab === "medicines" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm text-gray-400">{medicines.length} medicines</p>
              <button onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 px-4 py-2 rounded-xl text-sm font-semibold text-white">
                <Plus className="w-4 h-4" />
                Add Medicine
              </button>
            </div>

            {/* Add Form */}
            {showAddForm && (
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
                className="bg-[#111827]/40 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 mb-4">
                <h3 className="font-semibold text-white mb-4">Add New Medicine</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: "name", placeholder: "Medicine Name" },
                    { key: "generic_name", placeholder: "Generic Name" },
                    { key: "category", placeholder: "Category" },
                    { key: "manufacturer", placeholder: "Manufacturer" },
                    { key: "price", placeholder: "Price" },
                    { key: "stock_qty", placeholder: "Stock Qty" },
                  ].map((field) => (
                    <input key={field.key} placeholder={field.placeholder}
                      value={(newMedicine as any)[field.key]}
                      onChange={(e) => setNewMedicine({ ...newMedicine, [field.key]: e.target.value })}
                      className="bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-2 text-white placeholder:text-gray-500 text-sm outline-none focus:border-cyan-500/50" />
                  ))}
                  <select value={newMedicine.pharmacy_id}
                    onChange={(e) => setNewMedicine({ ...newMedicine, pharmacy_id: Number(e.target.value) })}
                    className="bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none">
                    {(pharmacies as any[]).map((p: any) => (
                      <option key={p.pharmacy_id} value={p.pharmacy_id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={addMedicine}
                    className="flex-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 py-2 rounded-xl text-white font-semibold text-sm">
                    Add Medicine
                  </button>
                  <button onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm">
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            <div className="space-y-3">
              {(medicines as any[]).map((medicine: any, i) => (
                <motion.div key={medicine.medicine_id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                  {editingMedicine?.medicine_id === medicine.medicine_id ? (
                    <div className="space-y-2">
                      <input value={editingMedicine.name} onChange={(e) => setEditingMedicine({ ...editingMedicine, name: e.target.value })}
                        className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none" />
                      <div className="flex gap-2">
                        <input value={editingMedicine.price} onChange={(e) => setEditingMedicine({ ...editingMedicine, price: e.target.value })}
                          placeholder="Price" className="flex-1 bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none" />
                        <input value={editingMedicine.stock_qty} onChange={(e) => setEditingMedicine({ ...editingMedicine, stock_qty: e.target.value })}
                          placeholder="Stock" className="flex-1 bg-[#1F2937]/50 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none" />
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => updateMedicine(editingMedicine)}
                          className="flex-1 bg-emerald-500/20 border border-emerald-500/30 py-2 rounded-xl text-emerald-400 text-sm flex items-center justify-center gap-1">
                          <Check className="w-4 h-4" /> Save
                        </button>
                        <button onClick={() => setEditingMedicine(null)}
                          className="flex-1 bg-white/5 border border-white/10 py-2 rounded-xl text-white text-sm flex items-center justify-center gap-1">
                          <X className="w-4 h-4" /> Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-white">{medicine.name}</p>
                        <p className="text-xs text-gray-400">{medicine.pharmacy_name} • {medicine.category}</p>
                        <div className="flex gap-3 mt-1">
                          <span className="text-sm text-emerald-400 font-bold">₹{medicine.price}</span>
                          <span className="text-sm text-gray-400">Stock: {medicine.stock_qty}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingMedicine(medicine)}
                          className="p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl hover:bg-cyan-500/20 transition-all">
                          <Pencil className="w-4 h-4 text-cyan-400" />
                        </button>
                        <button onClick={() => deleteMedicine(medicine.medicine_id)}
                          className="p-2 bg-red-500/10 border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-all">
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-3">
            {(orders as any[]).map((order: any, i) => (
              <motion.div key={order.order_id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-white">Order #{order.order_id}</p>
                    <p className="text-sm text-gray-400">{order.user_name} • {order.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                    order.status === "delivered" ? "bg-emerald-500/10 text-emerald-400" :
                    order.status === "pending" ? "bg-yellow-500/10 text-yellow-400" :
                    "bg-cyan-500/10 text-cyan-400"
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{order.pharmacy_name} • {order.order_type}</span>
                  <span className="text-white font-semibold">₹{order.total_amount}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{order.ordered_at}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-3">
            {(users as any[]).map((user: any, i) => (
              <motion.div key={user.user_id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="text-sm text-gray-400">{user.email}</p>
                    <p className="text-xs text-gray-500">{user.phone}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                    user.role === "admin" ? "bg-purple-500/10 text-purple-400" : "bg-cyan-500/10 text-cyan-400"
                  }`}>
                    {user.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}