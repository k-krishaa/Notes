import { useState } from "react";

function NoteInput({ darkMode, addNote, isLoggedIn }) {
  const [inputValue, setInputValue] = useState("");
  const maxLength = 200;

  const handleAdd = () => {
    if (inputValue.trim()) {
      addNote(inputValue);
      if (isLoggedIn) {
        setInputValue("");
      }
    }
  };

  const remainingChars = maxLength - inputValue.length;

  return (
    <div className="mb-8">
      <div className="flex gap-3 mb-2">
        <input 
          type="text" 
          placeholder="✍️ Write something amazing..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          maxLength={maxLength}
          className={`flex-1 px-5 py-3.5 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300 text-base ${darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400 focus:ring-emerald-500/30 focus:border-emerald-500' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-emerald-500/20 focus:border-emerald-500'}`}
        />
        <button 
          onClick={handleAdd} 
          className={`px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg ${darkMode ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white' : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white'}`}
        >
          Add
        </button>
      </div>
      <div className="flex justify-end">
        <span className={`text-xs font-medium ${remainingChars < 20 ? (darkMode ? 'text-red-400' : 'text-red-500') : (darkMode ? 'text-gray-400' : 'text-gray-500')}`}>
          {remainingChars} characters remaining
        </span>
      </div>
    </div>
  );
}

export default NoteInput;
