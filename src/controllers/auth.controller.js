const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken")

async function registerUser(req, res){
    const {username, email, password} = req.body
    
    const userAlreadyExists = await userModel.findOne({
        email
    })
    if(userAlreadyExists){
        return res.status(409).json({ 
            message: "User already exists"
        }) //return statement is very important taaki aage wala code run na ho database error faink kr marega
    }

    const user = await userModel.create({username, email, password})
    // saving the user into database

    const token = jwt.sign({
        id: user._id, //mongo db unique id banata hai toh wahi unique variable use krlo token create krne ke liye
    }, process.env.JWT_SECRET)
    // jwt.sign() creates a token
    // first parameter it needs is supposed to be a unique value for all the token generation
    // second is JWT SECRET KEY u can generate it online just google it 
    
    res.cookie("token", token);
    //token naam ki cookie mein token ko save kr rhe hai 
    
    res.status(201).json({
        message : "User registered successfully",
        user,
        // token // we dont send token anymore
    })
}


module.exports = { registerUser}
// ham ek objection retyrn kr rhe hai jiske ander ek function hai