const Employee = require('../model/Employee');

// const data = {
//   employees: require('../model/employees.json'),
//   setEmployees: function (data) { this.employees = data }

// };

const getAllEmployees = async (req, res) => {
  const employees = await Employee.find();
  if (!employees) return res.status(204).json({ 'message': 'No employees found.' });
  res.json(employees)
}

const createNewEmployee = async (req,
  res) => {
  if (!req?.body?.firstname || !req?.body?.lastname) {
    res.status(400).json({ "message": "First and last names are required " });
  }
  try {
    const result = await Employee.create({
      firstname: req.body.firstname,
      lastname: req.body.lastname
    });
    res.status(201).json(result);

  } catch (err) {
    console.err(err)

  }

}
// const newEmployee = {
//   "firstname": req.body.firstname,
//   "lastname": req.body.lastname
// }
// if (!newEmployee.firstname || !newEmployee.lastname) {
//   return res.status(400).json({ "message": 'First and last name are required ' });
// }
// data.setEmployees([...data.employees, newEmployee]);
// const newEmpl = new Employee(newEmployee)
// res.status(201).json(newEmpl);
// console.log("BODY:", req.body); 


const updateEmployee = async (req,
  res) => {
  if (!req?.body?.id) {
    res.status(400).json({ "message": "ID parameter is required. " });
  }
  const employee = await Employee.findOne({ _id: req.body.id }).exec();

  if (!employee) {
    return res.status(204).json({ 'message': `No employee matches ID ${req.body.id}.` });
  }
  // if (req.body?.firstname) employee.firstname = req.body.firstname;
  // if (req.body?.lasttname) employee.lastname = req.body.lastname;

  // // const filteredArray = data.employees.filter(emp => emp.id !== parseInt(req.body.id));
  // const result = await employee.save();
  await Employee.updateOne({
    firstname: req.body.firstname,
    lastname: req.body.lastname
  });

  const result = await Employee.findById(employee.id);
  res.status(200).json(result);


  // const employee = data.employees.find(emp => emp.id === parseInt(req.body.id));



  // const unsortedArray = [...filteredArray, employee];
  // data.setEmployees(unsortedArray.sort((a, b) => a.id > b.id ? 1 : a.id < b.id ? -1 : 0));
  // res.json(data.employees);
}

const deleteEmployee = async (req,
  res) => {
  if (!req?.body?.id) {
    res.status(400).json({ "message": "Employee ID is required " });
  }

  const employee = await Employee.findOne({ _id: req.body.id }).exec();
  if (!employee) {
    return res.status(204).json({ 'message': `No employee matches ID ${req.body.id}.` });
  }
  const result = await employee.deleteOne({ _id: req.body.id });
  res.json(result);


}
const getEmployee = async (req, res) => {
  if (!req?.params?.id) res.status(400).json({ "message": "Employee ID is required " });
  const employee = await Employee.findOne({ _id: req.params.id }).exec();
  if (!employee) {
    return res.status(204).json({ 'message': ` No employee matches  ID ${req.params.id} ` });
    res.json(employee)

  }
}

module.exports = {
  getAllEmployees,
  createNewEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployee,
};