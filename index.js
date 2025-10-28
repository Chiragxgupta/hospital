const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors");
const { patientl } = require("./patient");
const { doctorModel } = require("./doctor");
const app = express()

app.use(cors());
app.use(express.json)
app.post('/patients',async(req,res)=>{

    const Name = req.body.Name;
    const disease = req.body.disease;
    const email = req.body.email;
    const password = req.body.password;

    const patient = await patient1.create({
        Name : Name,
        disease : disease,
        email : email,
        password : password
    })
    req.json({
            message : "patient details entered"
    })
})

app.get('/patients',async(req, res) => {
    const patients = await patientl.find()
  res.json({
    patients : patients,
    message :"Patients is logged-in doctor"
  })

})


app.delete('/patients/:id', async(req, res) => {

    const patientId = req.params.id;
    const patient = await patientl.deleteOne({
        _id : patientId
    })
    res.json({
    message :"Delete patient record"
  })

})

app.put('/patients/:id',(req,res)=>{
    res.json({
        message :"Updated patient details "
    })
})

app.listen(3000, () => {
  console.log(`Example app listening on port 3000`)
})


mongoose.connect(mongodb-url)
.then(()=>{
    console.log("connected") 
})
.catch((e)=>{
    console.log("Not connected")
})


app.post('/signup', async(req,res) => {
  const email = req.body.email;
  const password = req.body.password;

    const user = await doctorModel.create({
      email,
      password,
    })

  res.json({
    message : "signed up"
  })
})

app.post('/signin', async(req,res) => {
  const email = req.body.email;
  const password = req.body.password;

  try{
      const user = await doctorModel.findOne({
        email : email,
        password:password
      })
      
      if(!user){
        res.json({
            response : "user not found"
        })
        return;
    }

      res.json({
        message : "signed in",
    })
  }
  catch(e){

    res.json({
      error : "wrong credentials"
    }) 
  }
})


app.post('/signup', async(req,res) => {
  const email = req.body.email;
  const password = req.body.password;

  const hashedPassword = await bcrypt.hash(password,5);
 
    const user = await UserModel.create({
      email : email,
      password : hashedPassword,
    })

    console.log(user)

  res.json({
    message : "signed up"
  })
})


app.post('/signin', async(req,res) => {
  const email = req.body.email;
  const password = req.body.password;
  
  try{
      const user = await doctorModel.findOne({
        email : email,
      })

      const decoded = await bcrypt.compare(password,user.password);

        if(!decoded){
          res.json({
            message : "wrong password"
          })
        }

          const token =  jwt.sign({
                _id : user._id
              },"JWT_SECRET")
              
              res.json({
                message : "signed in",
                token : token
            })
  }
  catch(e){
    res.json({
      error : "error"
    }) 
  }
})