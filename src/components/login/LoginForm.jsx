import { useState } from 'react'

function LoginForm({ darkMode, handleLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      handleLogin(email);
    }
  };

  return (
    <div className={`w-full max-w-md mx-auto p-10 rounded-2xl shadow-2xl transition-all duration-500 backdrop-blur-sm ${darkMode ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}>
      <div className="text-center mb-8">
        <div className="text-5xl mb-4">🔐</div>
        <h2 className={`text-3xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>Welcome Back</h2>
        <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Sign in to continue</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            autoFocus
            className={`w-full px-5 py-3.5 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300 ${darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-emerald-500/30 focus:border-emerald-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className={`w-full px-5 py-3.5 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300 ${darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-emerald-500/30 focus:border-emerald-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
          />
        </div>

        <button
          type="submit"
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg ${darkMode ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white' : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white'}`}
        >
          Sign In
        </button>
      </form>

      <p className={`text-center text-sm mt-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        Don't have an account? <span className={`font-semibold cursor-pointer transition-colors duration-300 ${darkMode ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-600 hover:text-emerald-700'}`}>Sign up</span>
      </p>
    </div>
  )
}

export default LoginForm