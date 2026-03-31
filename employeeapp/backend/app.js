var express = require('express');
var port = 3000;
var cors = require('cors')
// db
require("./db");
// import model file
var Employee = require("./model");  



var app = express();
//middleware
app.use(express.json());
app.use(cors());

// API endpoint
app.get("/", async (req, res) =>{
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// to add employee data
app.post("/", async (req, res) => {
    try {
        await Employee(req.body).save();
        res.json({ message: "Employee added successfully"});
    } catch (err) {
        res.status(500).json({ error: err.message });
    }   
});
// to delete employee data
app.delete("/:id", async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ message: "Employee deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// to update employee data
app.put("/:id", async (req, res) => {
    try {
        await Employee.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "Employee updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, function() {
    console.log(`Server is running on port ${port}`);
});