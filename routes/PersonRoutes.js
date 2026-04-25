const express =require('express');
const Person = require('../model/Person');
const { generateToken,jwtAuthMiddleware } = require('../jwt');
const router = express.Router();
const bcrypt=require('bcrypt');


// pagination

router.get('/:page',async(req,res)=>{
    try {
        
        const page =parseInt(req.params.page);

        const perpage=2;

        const totalData =await Person.countDocuments();

        const totalpage =Math.ceil(totalData/perpage);

        const response =await Person.find()
        .skip((page-1)*perpage)
        .limit(perpage)
        res.status(200).json({response,page,totalData,totalpage});


    } catch (error) {
        console.log(error);
        res.status(500).json({message:"internal server error"})
    }
})


router.post('/signup',async(req,res)=>{
    try {
        
        const data =req.body;
        const newPerson =new Person(data);
        const response = await newPerson.save();

        const payload = {
            id:response.id,
            username:response.username
        }

        const token =generateToken(payload);


        console.log("saved data..");
        res.status(200).json({response:response,token:token});

    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})


router.post('/login',async(req,res)=>{
    try {
        
        const {username,password} =req.body;
       
        const user= await Person.findOne({username:username});
        if(!user|| !(await user.comparePassword(password))){
            return res.status(401).json({message:"invalid username:password"})
        }

        const payload = {
            id:user.id,
            username:user.username
        }

        const token =generateToken(payload);


        res.status(200).json({token:token});

    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})


router.get('/profile',jwtAuthMiddleware,async(req,res)=>{
    try {
        
        const id =req.user.id;
        const response = await Person.findById(id);



      
        res.status(200).json({response:response});

    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})


router.get('/',async(req,res)=>{
    try {
        
        const response = await Person.find();
        console.log("fetch data..");
        res.status(200).json({response});

    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})

router.get('/:gen',async(req,res)=>{
    try {
        
        const gen =req.params.gen;
        if(gen==='male' || gen==='female' ||gen==='other'){

        
        
        const response = await Person.find({gender:gen});
        console.log("fetch data..");
        res.status(200).json({response});
        }

    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})

router.put('/:id',async(req,res)=>{
    try {
        
        const id =req.params.id;
        const updateData =req.body;

        // 👉 hash password if it's being updated
        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }
        
        const response = await Person.findByIdAndUpdate(id,updateData,{
            new:true,
            runValidators:true
        })
       
        if(!response){
            return res.status(404).json({message:"data not found"})
        }
 console.log("update data..");
        res.status(200).json({response});
    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})

router.delete('/:id',async(req,res)=>{
    try {
        
        const id =req.params.id;
        
        const response = await Person.findByIdAndDelete(id);
      
 if(!response){
            return res.status(404).json({message:"data not found"})
        }
          console.log("delete data..");
        res.status(200).json({message:"data delete",response});
    } catch (error) {
        
        console.log(error);
        res.status(500).json({message:"internal server error..."})
    }
})

module.exports=router;