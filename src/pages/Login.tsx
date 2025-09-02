import React, { useState } from "react";
import PageShell from "../components/PageShell";
import { useNavigate } from "react-router-dom";

interface Provider {
  name: string;
  bg: string; // utility classes for background
  icon: React.ReactNode;
}

const ssoProviders: Provider[] = [
  {
    name: "Google",
    bg: "bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
        <path fill="#EA4335" d="M12 11.99v4.79h6.69c-.27 1.73-2.02 5.07-6.69 5.07-4.02 0-7.29-3.33-7.29-7.45 0-4.12 3.27-7.45 7.29-7.45 2.29 0 3.83.97 4.71 1.8l3.21-3.09C17.97 3.4 15.27 2 12 2 5.92 2 1 6.92 1 13s4.92 11 11 11c6.35 0 10.56-4.46 10.56-10.74 0-.72-.08-1.27-.18-1.27H12Z" />
      </svg>
    )
  },
  {
    name: "GitHub",
    bg: "bg-gray-900 text-white hover:bg-gray-800",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 .5C5.37.5 0 5.87 0 12.54c0 5.32 3.44 9.83 8.2 11.43.6.12.82-.27.82-.6l-.02-2.1c-3.34.74-4.04-1.63-4.04-1.63-.55-1.43-1.36-1.8-1.36-1.8-1.12-.79.08-.78.08-.78 1.24.09 1.9 1.3 1.9 1.3 1.1 1.93 2.88 1.37 3.58 1.05.1-.82.43-1.37.78-1.68-2.67-.31-5.47-1.37-5.47-6.12 0-1.35.46-2.45 1.24-3.31-.12-.31-.54-1.56.12-3.26 0 0 1.01-.33 3.3 1.26a11.2 11.2 0 0 1 3-.42c1.02 0 2.05.14 3.01.42 2.28-1.59 3.29-1.26 3.29-1.26.66 1.7.24 2.95.12 3.26.78.86 1.23 1.96 1.23 3.31 0 4.77-2.81 5.8-5.49 6.1.44.39.83 1.15.83 2.33l-.01 3.45c0 .33.22.72.82.6 4.76-1.6 8.2-6.11 8.2-11.43C24 5.87 18.63.5 12 .5Z" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    bg: "bg-[#0A66C2] text-white hover:bg-[#0a5aad]",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.85v5.5H9.48V9h3.4v1.56h.05c.47-.9 1.62-1.85 3.33-1.85 3.56 0 4.21 2.34 4.21 5.37v6.37ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.22.79 24 1.77 24h20.46c.98 0 1.77-.78 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
      </svg>
    )
  }
];

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    // dummy login delay
    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 800);
  }

  return (
    <PageShell className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-xl border border-gray-200/70 dark:border-neutral-700/60 bg-neutral-900  text-white">
        {/* Left accent / marketing panel */}
        <div className="relative hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-primary via-secondary to-complimentary">
          <div>
            <h1 className="text-3xl font-bold leading-tight drop-shadow-sm">Welcome back</h1>
            <p className="mt-3 text-sm/6 text-white/90 max-w-xs">Sign in to explore the embedded document and try the AI chat assistant.</p>
          </div>
          <ul className="mt-8 space-y-3 text-sm/5">
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-white" /> Fast mock auth</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-white" /> Chat assistant UI</li>
            <li className="flex items-start gap-2"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-white" /> PDF viewer panel</li>
          </ul>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
        </div>

        {/* Right form panel */}
        <div className="p-8 md:p-10 flex flex-col bg-white dark:bg-black">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Sign in</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Use any values. This is a mock login.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5 flex-1" aria-describedby={error ? 'login-error' : undefined}>
            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-gray-300">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 text-black dark:text-white"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="password" className="block text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-gray-300">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 text-black dark:text-white"
                placeholder="Enter Password"
                autoComplete="current-password"
              />
            </div>
            {error && <p id="login-error" className="text-sm text-red-600" role="alert">{error}</p>}
            {/* Primary Sign in CTA (theme aware) */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex items-center justify-center gap-2 rounded-md bg-primary text-black dark:text-white border-1 py-2.5 text-sm font-semibold shadow-sm hover:brightness-110 dark:hover:bg-secondary transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 dark:focus-visible:ring-secondary/50 disabled:opacity-50"
            >
              {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"  />}
              {loading ? 'Signing in…' : 'Sign in'}
              <span className="absolute inset-px rounded-[6px] pointer-events-none opacity-0 group-hover:opacity-100 transition bg-white/5 dark:bg-white/10" />
            </button>

            {/* Secondary action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => navigate('/create-user')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-gray-700 dark:text-gray-200 px-4 py-2 text-xs font-semibold tracking-wide uppercase hover:bg-gray-50 dark:hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:focus-visible:ring-secondary/40 transition"
              >
                Create user
              </button>
              <button
                type="button"
                onClick={() => navigate('/change-password')}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-complimentary/10 via-primary/10 to-secondary/10 dark:from-complimentary/20 dark:via-primary/20 dark:to-secondary/20 text-black dark:text-white px-4 py-2 text-xs font-semibold tracking-wide uppercase hover:from-complimentary/20 hover:via-primary/20 hover:to-secondary/20 dark:hover:from-complimentary/30 dark:hover:via-primary/30 dark:hover:to-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:focus-visible:ring-secondary/40 transition"
              >
                Change password
              </button>
            </div>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-200 dark:border-neutral-700" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white dark:bg-neutral-900 px-3 text-[10px] font-medium tracking-wider uppercase text-gray-500 dark:text-gray-400">Or continue with</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {ssoProviders.map(p => (
                <button key={p.name} type="button" className={`group flex items-center justify-center gap-2 rounded-md py-2 text-xs font-semibold transition ${p.bg}`}>{p.icon}<span className="hidden sm:inline">{p.name}</span></button>
              ))}
            </div>
          </form>

          {/* Removed old text links now replaced by button CTAs above */}
        </div>
      </div>
    </PageShell>
  );
};

export default Login;
