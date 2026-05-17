"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-teal-600 font-medium animate-pulse">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  // GIAO DIỆN KHI ĐÃ ĐĂNG NHẬP
  if (status === "authenticated" && session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-50 via-slate-50 to-emerald-50 p-4">
        {/* Card Kính Mờ (Glassmorphism) */}
        <div className="w-full max-w-md bg-white/60 backdrop-blur-xl border border-white/80 p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-[0_20px_50px_-12px_rgba(20,184,166,0.2)]">

          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-teal-100/80 text-teal-700 text-sm font-semibold tracking-wide border border-teal-200/50 mb-4">
              ✨ Đăng nhập thành công
            </div>

            {/* Vòng tròn Avatar có viền Gradient */}
            <div className="relative w-32 h-32 mx-auto group">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-full blur opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img
                src={session.user?.image || ""}
                alt="Avatar"
                className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-xl"
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                {session.user?.name}
              </h1>
              <p className="text-slate-500 font-medium mt-1">{session.user?.email}</p>
            </div>

            {/* Khung chứa Token */}
            <div className="mt-8 p-4 bg-slate-800 rounded-2xl text-left border border-slate-700 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-teal-500/20"></div>
              <p className="text-xs text-slate-400 font-mono mb-2 uppercase tracking-wider">Backend Status</p>
              <div className="flex items-center gap-3">
                {(session as any).backendToken ? (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                    <span className="text-emerald-400 text-sm font-medium">Đã cấp JWT Token</span>
                  </>
                ) : (
                  <>
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>
                    <span className="text-red-400 text-sm font-medium">Lỗi cấp Token</span>
                  </>
                )}
              </div>
            </div>

            <button
              onClick={() => signOut()}
              className="w-full mt-8 px-6 py-3.5 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 shadow-sm hover:bg-slate-50 hover:text-red-600 hover:border-red-200 hover:shadow-md transition-all duration-300 active:scale-95"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GIAO DIỆN KHI CHƯA ĐĂNG NHẬP
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-900 via-slate-800 to-slate-900 p-4">
      {/* Vòng tròn sáng mờ trang trí phía sau */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 shadow-lg shadow-teal-500/30 mb-6 transform rotate-3 hover:rotate-6 transition-transform duration-300">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-3">
            My Auth App
          </h1>
          <p className="text-slate-400 font-medium">
            Next.js & NestJS Authentication
          </p>
        </div>

        <button
          onClick={() => signIn("google")}
          className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 bg-white text-slate-800 font-bold text-lg rounded-2xl hover:bg-slate-50 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(20,184,166,0.5)] hover:-translate-y-1 active:translate-y-0 active:scale-95"
        >
          {/* Icon Google */}
          <svg className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Tiếp tục với Google
        </button>

        <p className="text-center text-slate-500 text-sm mt-8">
          Hệ thống đang kết nối với Backend tại <br /><span className="text-teal-400 font-mono">localhost:3001</span>
        </p>
      </div>
    </div>
  );
}
