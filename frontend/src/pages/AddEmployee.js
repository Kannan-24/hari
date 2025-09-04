import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const initialState = {
  name: '',
  email: '',
  phone: '',
  designation: '',
  department: '',
  salary: ''
};

function AddEmployee() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5001/api/employees', form);
      toast.success('Employee added successfully');
      setForm(initialState);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="max-w-lg mx-auto bg-white p-6 rounded shadow" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4">Add Employee</h2>
      {['name', 'email', 'phone', 'designation', 'department', 'salary'].map(field => (
        <div key={field} className="mb-4">
          <label className="block mb-1 font-medium capitalize">{field}</label>
          <input
            type={field === 'salary' ? 'number' : 'text'}
            name={field}
            value={form[field]}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>
      ))}
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>
        {loading ? 'Adding...' : 'Add Employee'}
      </button>
    </form>
  );
}

export default AddEmployee;
