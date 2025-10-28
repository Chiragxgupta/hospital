const mongoose = require("mongoose");

const patient = new mongoose.Schema({
    Name : String,
    disease : String,
    wardnumber : Number,
    admitteddate : Date
})

const patientl = mongoose.model("patient",patient);


module.exports = {
    patientl
}