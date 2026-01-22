import React, { useState } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_BASE =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/auth";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    // Frontend validation (register only)
    if (!isLogin && password.length < 8) {
      setError("Password must be at least 8 characters long");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE}/${isLogin ? "login" : "register"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isLogin ? { email, password } : { name, email, password }
          ),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      if (isLogin) {
        localStorage.setItem("token", data.token);
        window.location.href = "/dashboard"; // temporary redirect
      } else {
        setSuccess("Account created successfully. Please sign in.");
        setIsLogin(true);
        setName("");
        setPassword("");
      }
    } catch (err) {
      setError(err.message || "Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 font-sans">
      {/* Branding */}
      <div className="flex flex-col items-center mb-8">
        <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
          <span className="text-white font-bold text-xl">R</span>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isLogin
            ? "Sign in to continue to ResolveX"
            : "Start managing issues with ResolveX"}
        </p>
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200 px-8 py-10 transition-all">
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-sm font-semibold text-slate-700">
                Full name
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
              />
            </div>
          )}

          <div>
            <label className="text-sm font-semibold text-slate-700">
              Email address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
            />
          </div>

          <div>
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>
              {isLogin && (
                <button
                  type="button"
                  className="text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
            />
          </div>

          {error && (
            <div className="text-sm rounded-lg px-4 py-2.5 border text-red-600 bg-red-50 border-red-100">
              {error}
            </div>
          )}

          {success && (
            <div className="text-sm rounded-lg px-4 py-2.5 border text-emerald-600 bg-emerald-50 border-emerald-100">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl py-3 font-bold shadow-md active:scale-[0.98] transition-all cursor-pointer"
          >
            {loading ? "Processing..." : isLogin ? "Sign in" : "Create account"}
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest text-slate-400">
              <span className="bg-white px-3 font-bold">
                Or continue with
              </span>
            </div>
          </div>

          <button
            type="button"
            className="w-full border border-slate-200 rounded-xl py-2.5 flex items-center justify-center gap-3 hover:bg-slate-50 active:scale-[0.98] transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="font-bold text-sm text-slate-700">Google</span>
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500 font-medium">
          {isLogin ? "New to ResolveX?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setError("");
              setSuccess("");
              setIsLogin(!isLogin);
            }}
            className="text-blue-600 font-bold hover:underline underline-offset-4 decoration-2 transition-all"
          >
            {isLogin ? "Create account" : "Sign in"}
          </button>
        </p>
      </div>

      <p className="mt-10 text-xs text-slate-400 font-medium uppercase tracking-widest">
        © 2026 ResolveX Inc.
      </p>
    </div>
  );
}
