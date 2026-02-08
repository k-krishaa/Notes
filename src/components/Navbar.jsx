import React from 'react'

function Navbar({ darkMode, setDarkMode, showLogin, setShowLogin, isLoggedIn, handleLogout, userEmail }) {
  const handleLoginClick = () => {
    if (isLoggedIn) {
      handleLogout();
    } else {
      setShowLogin(!showLogin);
    }
  };

  return (
    <nav className={`px-6 py-5 shadow-lg backdrop-blur-md transition-all duration-500 ${darkMode ? 'bg-gray-800/80 border-b border-gray-700' : 'bg-white/80 border-b border-gray-200'}`}>
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 
          onClick={() => !isLoggedIn ? null : setShowLogin(false)} 
          className={`text-2xl font-bold transition-all duration-300 ${isLoggedIn ? 'cursor-pointer hover:scale-105' : 'cursor-default'} ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}
        >
          📝 Notes
        </h1>
        <div className="flex items-center gap-3">
          {isLoggedIn && (
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${darkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-100 text-gray-800'}`}>
              <span className="text-lg">👤</span>
              <span className="text-sm font-medium">{userEmail}</span>
            </div>
          )}
          <button
            onClick={handleLoginClick}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-100 shadow-lg' : 'bg-gray-100 hover:bg-gray-200 text-gray-800 shadow-md'}`}
          >
            {isLoggedIn ? '🚪 Logout' : '🔐 Login'}
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 hover:scale-105 shadow-lg ${darkMode ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-white'}`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar