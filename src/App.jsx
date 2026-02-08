import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NoteInput from "./components/NoteInput";
import NotesList from "./components/NotesList";
import LoginForm from "./components/login/LoginForm";

function App() {
  const [notes, setNotes] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    const savedUser = localStorage.getItem('userEmail');
    if (savedNotes) setNotes(JSON.parse(savedNotes));
    if (savedUser) {
      setUserEmail(savedUser);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem('userEmail', userEmail);
    } else {
      localStorage.removeItem('userEmail');
    }
  }, [userEmail]);

  const addNote = (noteText) => {
    if (!isLoggedIn) {
      setShowLogin(true);
      return;
    }
    if (noteText.trim()) {
      setNotes([...notes, { id: Date.now(), text: noteText }]);
    }
  };

  const deleteNote = (id) => {
    if (!isLoggedIn) {
      setShowLogin(true);
      return;
    }
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleLogin = (email) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
  };

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-500 font-sans ${darkMode ? 'bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900' : 'bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50'}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} showLogin={showLogin} setShowLogin={setShowLogin} isLoggedIn={isLoggedIn} handleLogout={handleLogout} userEmail={userEmail} />

      <main className="flex-grow flex justify-center items-start px-4 py-12">
        {showLogin ? (
          <LoginForm darkMode={darkMode} handleLogin={handleLogin} />
        ) : (
          <div className={`w-full max-w-2xl rounded-2xl shadow-2xl p-8 transition-all duration-500 backdrop-blur-sm ${darkMode ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-200'}`}>
            <div className="flex justify-between items-center mb-8">
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>My Notes</h2>
              {notes.length > 0 && (
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${darkMode ? 'bg-emerald-600/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'}`}>
                  {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                </span>
              )}
            </div>
            <NoteInput darkMode={darkMode} addNote={addNote} isLoggedIn={isLoggedIn} />
            <NotesList darkMode={darkMode} notes={notes} deleteNote={deleteNote} />
          </div>
        )}
      </main>

      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;
