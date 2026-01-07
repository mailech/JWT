const { User } = require("../models/user");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

let loginController = async (req, res) => {
    console.log(req.body);
    const { email, password_hash } = req.body;
    console.log(email);
    console.log(password_hash);


    //Checking of the user si registered or not
    User.findOne({ email: req.body.email })
        .then(user => {
            console.log(user);
            if (!user) {
                return res.status(404).json({ message: 'invalid credentials' });


            }
            bcrypt.compare(password_hash, user.password_hash, function (err, result) {
                if (err) {
                    return res.status(400).json({ err });
                }
                if (!result) {
                    return res.status(401).json({ msg: "Invalid Credentials" });
                }
                const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'Subhash');
                const userSafe = user.toObject ? user.toObject() : { ...user };
                delete userSafe.password_hash;
                return res.status(200).json({ message: 'User Logged In Successfully', userDetails: userSafe, token });
            });
        })
        .catch (err => {
    return res.status(500).json({ message: 'Server Error', error: err.message });
});
}
//     if (!req.body || Object.keys(req.body).length === 0) {
//         return res.status(400).json({ message: 'Request body required. Send JSON with Content-Type: application/json' });
//     }

//     const { email, password_hash } = req.body;
//     if (!email || !password_hash) {
//         return res.status(400).json({ message: 'Both "email" and "password_hash" are required' });
//     }

//     try {
//         // Find user by email first
//         const user = await User.findOne({ email: email });
//         if (!user) {
//             return res.status(400).json({ msg: 'Invalid Credentials', email });
//         }

//         // Compare provided password with stored hashed password
//         const isMatch = await bcrypt.compare(password_hash, user.password_hash);
//         if (!isMatch) {
//             return res.status(400).json({ msg: 'Invalid Credentials', email });
//         }

//         const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'Subhash');

//         // Remove sensitive fields before sending
//         let userSafe = user.toObject ? user.toObject() : { ...user };
//         delete userSafe.password_hash;

//         return res.status(200).json({
//             message: 'User Logged In Successfully',
//             userDetails: userSafe,
//             token
//         });
//     } catch (err) {
//         return res.status(500).json({
//             message: 'Server Error',
//             error: err.message
//         });
//     }
// };
// / .then((user)=>{
//     if(user){
//         return res.status(200).json({
//             message: 'User Logged In Successfully' ,
//             userDetails:user
//         });
//         console.log(User);
//     }
// })
// res.status(200).json({
//     message: "Login Route is working"
// });

// }

module.exports = loginController;