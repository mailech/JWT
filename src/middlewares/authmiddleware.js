let jwt =  require('jsonwebtoken');
let authmiddleware = (req,res,next)=>{
    console.log(req.headers.authorization.split(" ")[1]);
    var token = req.headers.authorization.split(" ")[1]
    const JWT_SECRET = process.env.JWT_SECRET || 'Subhash';

    try{
    var decode = jwt.verify(token,JWT_SECRET );
    console.log(decode);
    }catch(err){
        return res.status(403).json({message: "Unauthorized Access"});
    }
    next();
    
}

exports.authmiddleware = authmiddleware;