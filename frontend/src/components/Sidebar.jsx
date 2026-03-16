import React from 'react';

const Sidebar = () => {
  return (
    <aside className="w-full md:w-64 space-y-8">
      <div>
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Categories</h3>
        <ul className="space-y-2">
          {['Coding', 'Marketing', 'Creative Writing', 'Midjourney', 'Productivity'].map(cat => (
            <li key={cat}>
              <button className="text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 w-full text-left px-3 py-2 rounded-lg transition-colors text-sm">
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Top Creators</h3>
        <ul className="space-y-3">
          {[1, 2, 3].map(i => (
            <li key={i} className="flex items-center gap-3 px-3">
              <div className="w-8 h-8 rounded-full bg-slate-700"></div>
              <span className="text-sm text-slate-300">Creator {i}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
