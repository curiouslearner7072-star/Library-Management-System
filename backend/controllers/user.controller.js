import multer from 'multer';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'


import userModel from "../models/user.model.js";



const storage = multer.diskStorage({
    destination : function(req,file,cb){
        if(fs.existsSync('./uploads')){
            cb(null,'./uploads')
        }else{
            fs.mkdirSync('./uploads')
                cb(null,'./uploads')
        }
    },
    filename : function(req,file,cb){
        const orgName = file.originalname;
        const fname = path.parse(orgName).name
        const ext = path.parse(orgName).ext
        const uniqueValue = Date.now();
        const filename = fname+'-'+uniqueValue+ext
        cb(null,filename);
    }
})

const upload = multer({storage:storage});

export const test = (req,res)=>{
    res.send("test")
}
export const addUser = async(req,res)=>{
    try{
        const uploadDataWidthFile = upload.single("profile");

        uploadDataWidthFile(req,res,async(err)=>{
            if(err) return res.status(400).json({message:err.message,success:false});

            console.log('body',req.body);
            console.log('file',req.file);


            let img = null;
            if(req.file){
                img = req.file.filename
            }
            const {name,email,password,contact} = req.body;
            const created = await userModel.create({
                name:name,
                email:email,
                password:password,
                contact:contact,
                image:img,
                isAdmin: isAdmin || false

            })
            return res.status(200).json({
                data:created,
                message:"User Data Created",
                success:true
            })
        })
            }catch(err){
                return res.status(500).json({message:err.message,success:false});
            }
}

export const getUsers = async(req,res)=>{
    try{
        console.log('controller',req.user)
        const userData = await userModel.find();
        return res.status(200).json({
        data:userData,
        message:"User Data Fetched",
        filepath:process.env.FILE_PATH,
        success:true
    })

    }catch(err){
        return res.status(500).json({message:err.message,success:false});
    }
}

export const getUser = async(req,res)=>{
    try{
        const userid = req.params.user_id;
        const userData = await userModel.findOne({_id:userid});
        return res.status(200).json({
            data:userData,
            message:"User Data Fetched",
            filepath:process.env.FILE_PATH,
            message:true
        })
    }catch(err){
        return res.status(500).json({message:err.message,success:false});
    }
}


export const updateUser = async(req,res)=>{
    try{
        const uploadDataWidthFile = upload.single("profile");
        uploadDataWidthFile(req,res,async(err)=>{
            if(err) return res.status(400).json({message:err.message,success:false});

            const userid = req.params.user_id
            const userData  = await userModel.findOne({_id:userid});
            console.log('body',req.body);
            console.log('file',req.file);

            let img = userData.image;
            if(req.file){
                img = req.file.filename
                if(fs.existsSync("/uploads/"+userData.image)){
                    fs.unlinkSync("./uploads/"+userData.image);
                }
            }
            const{name,email,password,contact} = req.body;
            const updateUser = await userModel.updateOne({_id:userid},{$set:{
                name:name,
                email:email,
                password:password,
                contact:contact,
                image:img
            }})
            if(updateUser.modifiedCount>0){
                return res.status(200).json({
                    message:"User Data Updated",
                    sussess:true
                })
            }
            return res.status(400).json({
                massage:"Something went wrong",
                success:false
            });
        })

    }catch(err){
        return res.status(500).json({message:err.message,success:false});
    }
}


export const deleteUser = async (req,res)=>{
    try{
        const userid = req.params.user_id;
        const userData = await userModel.findOne({_id:userid});
        const deleteUser = await userModel.deleteOne({_id:userid});

        if(deleteUser.deletedCount>0){
            if(fs.existsSync("./uploads/"+userData.image)){
                fs.unlinkSync("./uploads/"+userData.image)
            }
            return res.status(200).json({
                message:"User Data Deleted",
                success:true
            })
        }
        return res.status(400).json({
            message:"Something went worng"
        })
    }catch(err){
        return res.status(500).json({message:err.message,success:false});
    }
}


// Auth 

export const signUp = async (req,res)=>{
    try{
        const uploadDataWidthFile = upload.single("profile");

        uploadDataWidthFile(req,res,async(err)=>{
            if(err) return res.status(400).json({message:err.message,success:false});

            console.log('body',req.body);
            console.log('file',req.file);


            let img = null;
            if(req.file){
                img = req.file.filename
            }
        const {name,email,password,contact} = req.body;
        const existUser = await userModel.findOne({email:email});
        if(existUser){
            return res.status(400).json({
                message:"User already exist!",
                success:false
            })
        }

        const hashPassword = bcrypt.hashSync(password, 12);

        const saveuser = await userModel.create({
            name:name,
            email:email,
            password:hashPassword,
            contact:contact,
            image:img
        
        })
        console.log(hashPassword)

        return res.status(201).json({
            data:saveuser,
            message:"Signup successful",
            success:true
        })
    })
    }catch(err){
        return res.status(500).json({message:err.message,success:false});
    }
}


export const login = async (req,res)=>{
    try{
        const {email,password} = req.body;
        const existUser = await userModel.findOne({email:email});
        if(!existUser){
            return res.status(400).json({
                message:"User doesn't exist!",
                success:false
            })
        }

        const match = await bcrypt.compare(password, existUser.password);
        if(!match){
            return res.status(400).json({
                message:"Invalid credential",
                success:false
            })
        }

        

        const token = jwt.sign({
            data: {id:existUser._id}
          }, process.env.JWT_SECRET_KEY, { expiresIn: '30d' });
          console.log("secrete key",process.env.JWT_SECRET_KEY);
        const userdata = await userModel.findOne({email}).select('-password');

        return res.status(200).json({
            data:userdata,
            token,
            message:"Successful login",
            success:true
        })
    }catch(err){
        return res.status(500).json({message:err.message,success:false});
    }
}