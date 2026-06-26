const express=require('express');
const userModel = require('../models/user.model');
const jwt=require('jsonwebtoken')


const router=express.Router();

/* POST/ register /  REQ.BODY={USERNAME,PASSWORD} */
router.post('/register',async(req,res)=>{
    const {username,password}=req.body;
    const isUserExist=await  userModel.findOne({
        username
    })
    if(isUserExist){
        return res.status(409).json({
            message:"user alraedy exist"
        })
    }

    const user=await userModel.create({username,password})
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET)
    res.cookie("chacha",token)
    res.status(201).json({
        message:"user register successfully"
    })
})
router.get('/user',async (req,res)=>{
    const token=req.cookies.chacha
    if(!token){
        return res.status(401).json({
            messsage:"unathorized token not found"
        })
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        const user=await userModel.findOne({
            _id:decoded.id
        })
        return res.status(200).json({
            message:"user data fetch successfully",
            user
        })
    }
    catch(err){
        res.status(401).json({
            message:"invalid token"
        })
    }

})
router.post('/login',async(req,res)=>{
    const {username,password}=req.body;
    const isexistUser= await userModel.findOne({username})
    if(!isexistUser){
        return res.status(404).json({
            message:"user account not found"
        })
    }
    const isPasswordValid= isexistUser.password===password

    if(!isPasswordValid){
        return res.status(401).json({
            message:"incorrect password"
        })
    }
    const token= jwt.sign({id:isexistUser._id},process.env.JWT_SECRET)
    res.cookie('chacha',token)

    res.status(200).json({
        message:"user login successfully"
    })


})


module.exports=router;