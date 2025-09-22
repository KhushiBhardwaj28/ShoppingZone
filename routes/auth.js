const express=require('express');
const User = require('../models/User');
const passport = require('passport');
const router=express.Router();


//to show the form of signup
router.get('/register',(req,res)=>{
    res.render('auth/signup');
})




router.post('/register' , async(req,res)=>{
    try{
        let {email,password,username,role} = req.body;
        const user = new User({email,username,role});
        const newUser = await User.register(user , password );
        // res.redirect('/login');
        req.login( newUser , function(err){
            if(err){return next(err)}
            req.flash('success' , 'welcome,  you are registed succesfully');
            return res.redirect('/products');
        })
    }
    catch(e){
        req.flash('error' , e.message);
        return res.redirect('/register');
    }
})


//to get login form
router.get('/login',(req,res)=>{
    res.render('auth/login');
})

//to actually login via db
router.post('/login',
    passport.authenticate('local',{failureRedirect:'/login',failureMessage:true}),
    (req,res)=>{
        req.flash('success','Welcome Back')
        res.redirect('/products')  
    })

//logout
router.get('/logout',(req,res)=>{
    ()=>{
        req.logout(); 
    }
    req.flash('success','Good Bye frds,see you again')
    res.redirect('/login')
})




module.exports=router;