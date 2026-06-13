'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { apiPost } from '@/lib/api';

interface LoginResponse {
  success: boolean;
  token: string;
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await apiPost<LoginResponse>('/auth/login', {
        username,
        password,
      });

      if (response && response.success && response.token) {
        localStorage.setItem('token', response.token);
        router.push('/admin/dashboard');
      } else {
        setError('Invalid credentials');
      }
    } catch {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0A08] px-4 font-serif select-none">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.03] blur-[100px] pointer-events-none rounded-full" />

      {/* Login Card */}
      <div className="w-full max-w-md bg-[#11100D] border border-[#D4AF37]/20 p-8 md:p-10 rounded-sm shadow-2xl relative z-10 transition-all duration-300 hover:border-[#D4AF37]/40">
        
        {/* Branding Header */}
        <div className="text-center mb-8">
          <h2 className="text-xs tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-2">
            Sri Lakhan
          </h2>
          <h1 className="text-2xl md:text-3xl text-stone-100 font-normal tracking-wide">
            Admin Login
          </h1>
          <div className="w-12 h-[1px] bg-[#D4AF37]/50 mx-auto mt-4" />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-3 bg-red-950/40 border border-red-800/50 text-red-200 text-sm rounded-sm text-center font-sans tracking-wide">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Username Field */}
          <div>
            <label 
              htmlFor="username" 
              className="block text-xs uppercase tracking-widest text-[#D4AF37]/80 font-sans mb-2"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors duration-200 placeholder-stone-700"
              placeholder="Enter administrator username"
              autoComplete="username"
            />
          </div>

          {/* Password Field */}
          <div>
            <label 
              htmlFor="password" 
              className="block text-xs uppercase tracking-widest text-[#D4AF37]/80 font-sans mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors duration-200 placeholder-stone-700"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] font-medium py-3.5 transition-all duration-300 rounded-sm mt-2 cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Login to Showroom'}
          </button>
        </form>

        {/* Footer Subtext */}
        <p className="text-center text-[10px] text-stone-600 tracking-wider font-sans mt-8">
          Authorized Personnel Only • Heritage of Trust Since 1985
        </p>
      </div>
    </div>
  );
}