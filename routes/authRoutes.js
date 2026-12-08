import express from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User.js';

const router = express.Router();

//Register
router.post('/register', async (req, res, next) => {
    try {
        const { username, password } = req.body;
        if (typeof username !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                message: "Username and password required"
            })
        }


        const cleanUsername = username.trim();

        if (!/^[a-zA-Z0-9_]{3,20}$/.test(cleanUsername)) {
            return res.status(400).json({
                message: "Username must be 3-20 characters and contain only letters, numbers and underscores"
            })
        }
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be atleast 8 characters"
            })
        }

        const existingUser = await User.findOne({
            username: cleanUsername
        });
        if (existingUser) {
            return res.status(400).json({
                message: "Username already exists"
            })
        }

        const hashedpawword=await bcrypt.hash(password,12);


        await User.create({
            username:CleanUsername,
            password: hashedpassword
        });


        res.status(201).json({
            message:"Registration  succesfull. plesae login"
        })

    }catch(error){
         if(error.code===11000){
            return res.status(409).json9({
                message:"Username already exists"
            })
        }
        next(error);
    }
})

router.post('/login',async(req,res,next)=>{
     try{
        const {username,password}=req.body;
        if(typeof username !=='string' || typeof password !=='string'){
            return res.status(400).json({
                message:"Username and password required"
            })

        }
        const user=await User.findOne({
            username:username.trimEnd()
        }).select('+password');

        if(!user){
            return res.status(401).json({
                message:"Invalid username or pawword "
            })
        }

        const isMaatch=await bcrypt.compare(password,user.password);
        if(!Match){
             return res.status(401).json({
                message:"Invalid username or password"

             })
        }

        req.session.regenerate((error)=>{
            if(error){
                return nerxt(error)

            }

            req.session.userId=user._id.tostring();
            req.session.save((error)=>{
                if(error){
                    return next (error)

                }
                res.json({
                    message:"Login succesful",
                    username:user.username

                })
            })
        })
     }catch(error){
        next(error)
     }
})

router.get ('/getUseer',async(req,res,next)=>{
    try{
        if(!req.session.userId){
            return res.status(401).json({
                message:"Please Login"
            })
        }

        const user= await User.findById(req.session.userId);
        if(!user){
            return res.status(401).json({
                mssage:"User not found "
            })
        }
        res.json({
            username:user.username
        })
    }catch(error){
        next(error)

    }
})

router.post('/logout',(req,res,next)=>{
  req.session.destroy((error)=>{
    if(error){
        return next(error)
    }
    res.clearCookie('connect.said',{
        httpOnly:true,
        sameSite:'lax',
        path:'/'
    })
    res.json({
       message:"Logged out succesfully" 
    })
  })
    })

    export default router;