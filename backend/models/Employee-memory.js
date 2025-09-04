// In-memory employee storage for testing without MongoDB
let employees = [];
let nextId = 1;

class Employee {
  constructor(data) {
    this.id = nextId++;
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.designation = data.designation;
    this.department = data.department;
    this.salary = data.salary;
    this.createdAt = new Date();
  }
}

// Mock Mongoose-like methods
Employee.find = (filter = {}) => {
  let filtered = [...employees];
  
  if (filter.$or) {
    filtered = filtered.filter(emp => 
      filter.$or.some(condition => {
        const field = Object.keys(condition)[0];
        const regex = condition[field].$regex;
        return emp[field]?.toLowerCase().includes(regex.toLowerCase());
      })
    );
  }
  
  if (filter.department) {
    filtered = filtered.filter(emp => emp.department === filter.department);
  }
  
  if (filter.designation) {
    filtered = filtered.filter(emp => emp.designation === filter.designation);
  }
  
  return {
    sort: (sortObj) => {
      const field = Object.keys(sortObj)[0];
      const order = sortObj[field];
      filtered.sort((a, b) => {
        if (order === 1) return a[field] > b[field] ? 1 : -1;
        return a[field] < b[field] ? 1 : -1;
      });
      return {
        skip: (num) => ({
          limit: (num) => filtered.slice(0, num)
        })
      };
    }
  };
};

Employee.countDocuments = (filter = {}) => employees.length;

Employee.findById = (id) => employees.find(emp => emp.id == id);

Employee.findByIdAndUpdate = (id, data) => {
  const index = employees.findIndex(emp => emp.id == id);
  if (index !== -1) {
    employees[index] = { ...employees[index], ...data };
    return employees[index];
  }
  return null;
};

Employee.findByIdAndDelete = (id) => {
  const index = employees.findIndex(emp => emp.id == id);
  if (index !== -1) {
    return employees.splice(index, 1)[0];
  }
  return null;
};

Employee.prototype.save = function() {
  employees.push(this);
  return Promise.resolve(this);
};

module.exports = Employee;
