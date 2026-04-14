import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Pill, Mail, Lock, Eye, EyeOff, User, Phone, MapPin } from "lucide-react";
import { useAuth } from "../AuthContext";

export function Login() {
  const navigate = useNavigate();
  const { login, register, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (isLogin) {
      const success = await login(email, password);
      if (success) navigate("/home");
    } else {
      const success = await register(name, email, password, phone, address);
      if (success) {
        setIsLogin(true);
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-[120px]" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md relative z-10">
        <div className="bg-[#111827]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 p-3 rounded-xl">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Medicine Finder</h2>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="tel" placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="text" placeholder="Your address" value={address} onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#1F2937]/50 border border-white/10 rounded-xl pl-12 pr-12 py-3 text-white placeholder:text-gray-500 focus:border-cyan-500/50 transition-all outline-none" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all active:scale-[0.98] disabled:opacity-50">
              {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
            </button>

            <button type="button" onClick={() => setIsLogin(!isLogin)}
              className="w-full border border-white/20 text-white py-3 rounded-xl font-semibold hover:bg-white/5 transition-all active:scale-[0.98]">
              {isLogin ? "Create Account" : "Back to Login"}
            </button>

            <div className="flex items-center justify-between text-sm">
              <button type="button" onClick={() => navigate("/home")} className="text-gray-400 hover:text-white transition-colors">
                Continue as Guest
              </button>
              <button type="button" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                Forgot Password?
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}