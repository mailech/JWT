const { mongoose } = require("../config/db");

let userSchema = new mongoose.Schema({   //JS Object
    firstname: String,
    lastname: String,
    email: String,
    username:{
        type: String,
        required:true
    },
    password_hash:String,
    role: {
        type:String,
        enum:['admin','teacher','student'],
        default:"student"
    }
 },{
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});
 userSchema.virtual('password')
    .set(function(password){
        this.hash_password = bcrypt.hashSync(password, 10);
    });

// let userSchema = new mongoose.Schema({
//     firstname: String,
//     lastname: String,
//     email: String,
//     username: { type: String, unique: true, required: true },
//     password_hash: String,
//     role:String,
//     date: { type: Date, default: Date.now }
// },{timestamps:true});
const User = mongoose.model('User', userSchema);

exports.User = User;