const express = require('express')
require("./connection")



//login
app.post("/login", async (req, res) => {
  try {
    var user = await userModel.findOne({ Email: req.body.Email });
    if (!user) {
      return res.send({message:"User not found"});
    }
    if (user.password === req.body.password) {
       return res.send({
        message: "Logged in successfully",
        userType: user.userType,
        name: user.Name,       
        email: user.Email,     
        userId: user._id
      });
    } else {
      return res.send({message:"Invalid credentials"});
    }
  } catch (error) {
    console.log(error);
    return res.send({message:"An error occurred"});
  }
});


//port
app.listen(3004,()=>{
    console.log("port is running at 3004")
})