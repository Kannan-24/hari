import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const departments = ['HR', 'Engineering', 'Sales', 'Marketing'];
const designations = ['Manager', 'Developer', 'Designer', 'Salesperson'];

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  useEffect(() => {
    fetchEmployees();
  }, [search, department, designation, sortBy, order, page]);

  const fetchEmployees = async () => {
    try {
      const params = { search, department, designation, sortBy, order, page, limit };
      const res = await axios.get('http://localhost:5001/api/employees', { params });
      setEmployees(res.data.employees);
      setTotal(res.data.total);
    } catch (err) {
      toast.error('Failed to fetch employees');
    }
  };

  const handleDelete = async id => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await axios.delete(`http://localhost:5001/api/employees/${id}`);
      toast.success('Employee deleted');
      fetchEmployees();
    } catch (err) {
      toast.error('Failed to delete employee');
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Employee List</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search by name, email, or phone"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-1/3"
        />
        <select value={department} onChange={e => setDepartment(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Departments</option>
          {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
        </select>
        <select value={designation} onChange={e => setDesignation(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Designations</option>
          {designations.map(des => <option key={des} value={des}>{des}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border rounded px-3 py-2">
          <option value="name">Name</option>
          <option value="salary">Salary</option>
        </select>
        <select value={order} onChange={e => setOrder(e.target.value)} className="border rounded px-3 py-2">
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Phone</th>
            <th className="p-2">Designation</th>
            <th className="p-2">Department</th>
            <th className="p-2">Salary</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id} className="border-t">
              <td className="p-2">{emp.name}</td>
              <td className="p-2">{emp.email}</td>
              <td className="p-2">{emp.phone}</td>
              <td className="p-2">{emp.designation}</td>
              <td className="p-2">{emp.department}</td>
              <td className="p-2">{emp.salary}</td>
              <td className="p-2 flex gap-2">
                <a href={`/edit/${emp._id}`} className="text-blue-600">Edit</a>
                <button onClick={() => handleDelete(emp._id)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-between items-center mt-4">
        <span>Page {page} of {Math.ceil(total / limit)}</span>
        <div className="flex gap-2">
          <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-3 py-1 border rounded">Prev</button>
          <button onClick={() => setPage(page + 1)} disabled={page * limit >= total} className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;
