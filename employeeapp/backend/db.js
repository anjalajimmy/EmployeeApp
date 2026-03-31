// install mongoose package using npm i mangoose
//import mongoose package
var mongoose= require("mongoose");
// db connection
//mongoose.connect("url").then(()=>{}).catch((err)=>{console.log(err)})
mongoose
    .connect("mongodb+srv://anjalajimmy273_db_user:anjala@cluster0.mkxuiie.mongodb.net/shortterm?appName=Cluster0")
    .then(()=>{
        console.log("Db connected successfully");
    })
    .catch((err)=>{
        console.log(err)})