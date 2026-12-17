import React from 'react';

function Header({ searchQuery, setSearchQuery }) {
  const loggedInUser = localStorage.getItem('school_user') || 'Guest';

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <header className="flex justify-between items-center mb-6 bg-white p-3 sm:p-4 rounded-2xl shadow-sm border border-gray-100 gap-4">
      <div className="flex-1 sm:flex-initial sm:w-80">
        <input 
          type="text" 
          placeholder="Search..." 
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full bg-gray-50 border border-gray-200 rounded-full px-4 sm:px-5 py-2 outline-none text-sm focus:border-emerald-500 transition-colors"
        />
      </div>
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <button className="p-2 bg-gray-50 rounded-full text-gray-500 hover:bg-gray-100 text-sm sm:text-base">🔔</button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
            {loggedInUser.charAt(0).toUpperCase()}
          </div>
          <span className="hidden sm:inline text-sm font-semibold text-gray-700">{loggedInUser}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
