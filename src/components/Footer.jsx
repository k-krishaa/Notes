function Footer({ darkMode }) {
  return (
    <footer className={`text-center text-sm py-6 transition-all duration-500 border-t ${darkMode ? 'text-gray-400 bg-gray-800/50 border-gray-700' : 'text-gray-500 bg-white/50 border-gray-200'}`}>
      <p className="font-medium">Made with 💚 by Notes App</p>
      <p className="text-xs mt-1 opacity-75">© 2026 All rights reserved</p>
    </footer>
  );
}

export default Footer;
