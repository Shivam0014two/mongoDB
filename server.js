const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const studentSchema = new mongoose.Schema({
    name:String,
    age:Number,
    course:String,
    city:String
});

const Student = mongoose.model("Student",studentSchema);

app.post("/addStudent",async(req,res)=>{
    console.log(req.body);   // debugging
    const student = new Student(req.body);
    await student.save();
    res.send("Student Added");
});


app.get("/students",async(req,res)=>{
    const data = await Student.find();
    res.json(data);
});

app.listen(3000,()=>{
    console.log("Server Started on port 3000");
});