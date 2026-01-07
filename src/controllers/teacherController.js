let teacherController = (req,res)=>{
    res.status(200).json({message: "Teacher created successfully"});
}

exports.teacherController = teacherController;