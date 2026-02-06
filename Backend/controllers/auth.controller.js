import genToken from "../config/token.js";
import User  from "../models/user.model.js";
import bcrypt from "bcryptjs";
export const signUp=async(req,res)=>{
try{
    const{name,email,password}=req.body;
    const existEmail=await User.findOne({email})
    if(existEmail){
        return res.status(400).json({message:"email already exits!"})
    }
    if(password.length<6){
        return res.status(400).json({message:"password must be at least 6 characters long!"})
    }

    const hashedPassword=await bcrypt.hash(password,10);
    const user=await User.create({
        name,password:hashedPassword,email
    })

const token=await genToken(user._id);
res.cookie("token",token,{
    httpOnly:true,
    maxAge:7*24*60*60*1000,
    sameSite:"strict",
    secure:false
})
return res.status(201).json(user)
    
}
catch(error){
    res.status(500).json({message:"Internal server error"})
}
}
//login
 export const Login=async(req,res)=>{
try{
    const{email,password}=req.body;
    const user=await User.findOne({email})
    if(!user){
        return res.status(400).json({message:"email doesn't exits!"})
    }
  const isMatch=await bcrypt.compare(password,user.password)

  if(!isMatch){
    return res.status(400).json({message:"incorrect password"})
  }

const token=await genToken(user._id);
res.cookie("token",token,{
    httpOnly:true,
    maxAge:7*24*60*60*1000,
    sameSite:"strict",
    secure:false
})
return res.status(200).json(user)
    
}
catch(error){
    res.status(500).json({message:`login error error: ${error.message}`})
}
}

//logout

export const logout= async (req,res)=>{
    try{
        res.clearCookie("token");
        return res.status(200).json({message:"logout successfully"})
    }
catch(error){
    res.status(500).json({message:`logout error: ${error.message}`})
}

}
    

export const logOut=async (req,res)=>{
try{
    res.clearCookie("toekn");
    return res.status(200).json({message:"logout successfully"})

}
catch(error){
        res.status(500).json({message:`logout error: ${error}`})

}
}