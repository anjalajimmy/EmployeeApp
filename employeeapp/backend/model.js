// import mongoose
var mongoose = require("mongoose");

//create schema for the data
var EmployeeSchema = new mongoose.Schema({
Empname: String,
EmployeeID: String,
Email: String,
phoneno: String,
Department: String
})

//create a model for the data
//var modelName = mongoose.model("collectionName",schemaName)
var Employee = mongoose.model("Employees",EmployeeSchema);
//export the model to use it in other files
module.exports = Employee;