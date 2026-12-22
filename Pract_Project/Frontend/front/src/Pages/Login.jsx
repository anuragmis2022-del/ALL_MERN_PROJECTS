
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { addUserData } from "../Utils/Redux/UserSlice";

function Login() {
  const nav = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      dispatch(addUserData(res.data.data));
      toast.success("Welcome back!");
      nav("/Dashboard");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid Credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080F25] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-7xl min-h-[650px] grid md:grid-cols-2 overflow-hidden rounded-3xl shadow-2xl border border-white/10">

        {/* LEFT SECTION */}
        
{/* LEFT SECTION */}
<div className="relative bg-gradient-to-br from-[#142B55] via-[#123D78] to-[#1764A5] p-8 md:p-12 lg:p-14 flex flex-col justify-between text-white overflow-hidden">

  {/* Background decoration */}
  <div className="absolute w-80 h-80 bg-blue-400/20 rounded-full blur-3xl -top-20 -right-20"></div>
  <div className="absolute w-72 h-72 bg-cyan-300/10 rounded-full blur-3xl bottom-0 left-0"></div>

  {/* Branding */}
  <div className="relative z-10">

    <div className="flex items-center gap-3 mb-14">

      <div className="w-12 h-12 shrink-0 bg-white/15 border border-white/20 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg">
        T
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-wide">
          TeamFlow
        </h2>

        <p className="text-[10px] text-blue-200 tracking-[2px] uppercase mt-1">
          Management Application
        </p>
      </div>

    </div>

    {/* Main Heading */}

    <p className="text-cyan-300 text-xs md:text-sm font-bold tracking-[3px] uppercase mb-5">
      Work Smarter. Together.
    </p>

    <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.15] tracking-tight mb-6">

      Everything your
      <br />

      team needs,
      <br />

      <span className="text-cyan-300">
        in one place.
      </span>

    </h1>

    <p className="text-blue-100 text-base md:text-lg leading-8 max-w-md">
      Manage your organization, collaborate with your team,
      track tasks and stay connected with TeamFlow.
    </p>

  </div>

  {/* Feature Cards */}

  <div className="relative z-10 grid grid-cols-2 gap-4 mt-12">

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:bg-white/15 transition">

      <div className="text-2xl mb-3">👥</div>

      <h3 className="font-bold text-sm md:text-base mb-2">
        Team Management
      </h3>

      <p className="text-xs text-blue-100 leading-5">
        Organize teams and employees.
      </p>

    </div>

    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:bg-white/15 transition">

      <div className="text-2xl mb-3">📊</div>

      <h3 className="font-bold text-sm md:text-base mb-2">
        Task Tracking
      </h3>

      <p className="text-xs text-blue-100 leading-5">
        Manage work and monitor progress.
      </p>

    </div>

  </div>

  {/* Footer */}

  <p className="relative z-10 text-xs text-blue-200 mt-10">
    © 2026 TeamFlow. All rights reserved.
  </p>

</div>

        {/* RIGHT SECTION */}
        <div className="bg-[#F8FAFC] flex items-center justify-center p-6 md:p-12">

          <div className="w-full max-w-md">

            <div className="mb-10">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold mb-5">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                SECURE LOGIN
              </div>

              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Welcome back!
              </h2>

              <p className="text-slate-500">
                Sign in to continue to your TeamFlow workspace.
              </p>
            </div>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-slate-200 bg-white rounded-xl px-4 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                <span className="text-slate-400 mr-3">✉</span>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full py-3.5 outline-none text-slate-800 bg-transparent placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="flex items-center border border-slate-200 bg-white rounded-xl px-4 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                <span className="text-slate-400 mr-3">🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleLogin();
                  }}
                  className="w-full py-3.5 outline-none text-slate-800 bg-transparent placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="button"
              disabled={loading}
              onClick={handleLogin}
              className="w-full mt-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing you in..." : "Sign In →"}
            </button>

            {/* Security info */}
            <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 text-xs">
              <span>🔐</span>
              Your workspace is protected with secure authentication.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
