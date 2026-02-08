function NotesList({ darkMode, notes, deleteNote }) {
  return (
    <div className="space-y-4">
      {notes.length === 0 ? (
        <div className={`p-12 rounded-xl text-center ${darkMode ? 'text-gray-400 bg-gray-700/30' : 'text-gray-400 bg-gray-50'}`}>
          <p className="text-lg">📝 No notes yet</p>
          <p className="text-sm mt-2">Start by adding your first note above</p>
        </div>
      ) : (
        notes.map((note, index) => (
          <div 
            key={note.id} 
            className={`p-5 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl flex justify-between items-start group ${darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-750 text-gray-100 border border-gray-600' : 'bg-gradient-to-br from-white to-gray-50 text-gray-900 border border-gray-200'}`}
          >
            <div className="flex-1">
              <span className={`text-xs font-semibold mb-2 block ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>Note #{notes.length - index}</span>
              <p className="text-base leading-relaxed break-words">{note.text}</p>
            </div>
            <button
              onClick={() => deleteNote(note.id)}
              className={`ml-4 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100 flex-shrink-0 ${darkMode ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg' : 'bg-red-500 hover:bg-red-600 text-white shadow-md'}`}
            >
              🗑️
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default NotesList;
