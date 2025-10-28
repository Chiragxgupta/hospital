const mongoose = require("mongoose");

const doctor = new mongoose.Schema({
    name : String, required:true,
    email : String ,required:true,unique:true,
    password : String,required:true
})

const patient = new mongoose.Schema({
    Name : String,
    disease : String,
    wardnumber : Number,
    admitteddate : Date
})

const doctorModel = mongoose.model("doctor",doctor);
const patientModel = mongoose.model("patient",patient);

// Step 3 : Exporting the model
module.exports = {
    doctorModel,
    patientModel
}
