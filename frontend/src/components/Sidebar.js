import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow flex flex-col min-h-screen">
      <nav className="flex flex-col gap-2 p-4">
        <NavLink to="/" className={({ isActive }) => isActive ? 'font-bold text-blue-600' : 'text-gray-700'}>Dashboard</NavLink>
        <NavLink to="/add" className={({ isActive }) => isActive ? 'font-bold text-blue-600' : 'text-gray-700'}>Add Employee</NavLink>
        <NavLink to="/list" className={({ isActive }) => isActive ? 'font-bold text-blue-600' : 'text-gray-700'}>Employee List</NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
