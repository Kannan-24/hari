import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    designation: '',
    department: '',
    salary: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5001/api/employees/${id}`)
      .then(res => setForm(res.data))
      .catch(() => toast.error('Failed to fetch employee'));
  }, [id]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`http://localhost:5001/api/employees/${id}`, form);
      toast.success('Employee updated');
      navigate('/list');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="max-w-lg mx-auto bg-white p-6 rounded shadow" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold mb-4">Edit Employee</h2>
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
        {loading ? 'Updating...' : 'Update Employee'}
      </button>
    </form>
  );
}

export default EditEmployee;
