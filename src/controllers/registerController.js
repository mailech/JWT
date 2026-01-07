const { User } = require("../models/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//JS Higher-Order-Functions
let registerController = async(req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: 'Request body required. Send JSON with Content-Type: application/json' });
    }

    if (!req.body.password_hash) {
        return res.status(400).json({ message: 'Field "password_hash" is required in the request body' });
    }

    console.log(req.body);
    console.log(req.body.password_hash);
    const saltRounds = 10;
    let encrypted_password  = bcrypt.hashSync(req.body.password_hash, saltRounds);
    req.body.password_hash = encrypted_password;
    console.log("Encrypted password: ", encrypted_password);
    

    //1. Check if the user is already registered or not
    const user  = await User.findOne({email: req.body.email})
        if(user){
            return res.status(400).json({
                message: 'User already registered with this email' ,
                email: req.body.email
               });
        }
    
    

    //2. DB insertion code will be here 
    const person = new User(req.body);
    var token  = jwt.sign({ role: req.body,roel: req.role},'Subhash');
    person.save()
    .then(() => {
     res.status(200).json({
         message: 'Data saved successfully!',
         msg:"User Registered Successfully" ,
         token:token
        })})
    .catch((err)=>{
        res.status(400).json({
        message: 'Error in saving data' ,
        error: err.message
       })});
       console.log(token);
       
    //temp response
    // res.status(200).json({
    //      message: 'Register route is working!' 
    //     });
}



module.exports = registerController;