function NoteItem({ darkMode }) {
  return (
    <li className={`p-4 rounded-lg shadow-sm transition-all duration-200 ${darkMode ? 'bg-gray-700 text-gray-100 hover:bg-gray-650 hover:shadow-md' : 'bg-gray-50 text-gray-900 hover:bg-white hover:shadow-md'}`}>
      Single note
    </li>
  );
}

export default NoteItem;
