const User = require('../model/User');

const getAllUsers = async (req, res) => {
  const users = await User.find();
  if(!user) return res.status(204).json( { 'message':'No users found.'} );
  res.json(users)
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




  // const employee = data.employees.find(emp => emp.id === parseInt(req.body.id));



  // const unsortedArray = [...filteredArray, employee];
  // data.setEmployees(unsortedArray.sort((a, b) => a.id > b.id ? 1 : a.id < b.id ? -1 : 0));
  // res.json(data.employees);


const deleteUser = async (req,
  res) => {
     if(!req?.body?.id ){
      res.status(400).json({"message": "User ID is required "});
    }
   
  const user = await User.findOne({_id:req.body.id}).exec();
   if (!user) {
    return res.status(204).json({ 'message': `No user matches ID ${req.body.id}.` });
   }
   const result = await user.deleteOne({_id:req.body.id});
  res.json(result);


}
const getUser = async (req, res) => {
  if(!req?.params?.id)  res.status(400).json({"message": "User ID is required "});
     const user = await User.findOne({_id:req.params.id}).exec();
      if (!user) {
    return res.status(204).json({ 'message': ` No user matches  ID ${req.params.id} ` });
    res.json(user)   
 
}
}

module.exports = {
  getAllUsers,
  deleteUser,
  getUser,
};