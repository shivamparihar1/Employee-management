const mongoose = require('mongoose');
const Employee = require('../models/employee');

const validateId = (id) => mongoose.Types.ObjectId.isValid(id);

const createEmployee = async (req, res, next) => {
  try {
    const { name, department, salary } = req.body;

    if (!name || !department || salary === undefined) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (typeof salary !== 'number' || salary <= 0) {
      return res.status(400).json({ message: 'Salary must be a number greater than 0' });
    }

    const employee = new Employee({ name, department, salary });
    const savedEmployee = await employee.save();

    res.status(201).json(savedEmployee);
  } catch (error) {
    next(error);
  }
};

const getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateId(id)) {
      return res.status(400).json({ message: 'Invalid employee id' });
    }

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(employee);
  } catch (error) {
    next(error);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, department, salary } = req.body;

    if (!validateId(id)) {
      return res.status(400).json({ message: 'Invalid employee id' });
    }

    if (!name || !department || salary === undefined) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (typeof salary !== 'number' || salary <= 0) {
      return res.status(400).json({ message: 'Salary must be a number greater than 0' });
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      { name, department, salary },
      { new: true, runValidators: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(updatedEmployee);
  } catch (error) {
    next(error);
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!validateId(id)) {
      return res.status(400).json({ message: 'Invalid employee id' });
    }

    const deletedEmployee = await Employee.findByIdAndDelete(id);
    if (!deletedEmployee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getHighSalaryEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find({ salary: { $gt: 50000 } });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getHighSalaryEmployees,
};
