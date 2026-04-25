const express =require('express');
const bcrypt =require('bcrypt');
const app =express();
const db=require('./db');

const bodyParser =require('body-parser');
app.use(bodyParser.json());

const passport =require('./auth');
 
app.use(passport.initialize());
const localAuthMiddleware = passport.authenticate('local',{session:false});

app.get('/',localAuthMiddleware,(req,res)=>{
    res.send("hi this is voting data");
}) 

const personRoutes =require('./routes/PersonRoutes');
app.use('/person',personRoutes);

app.listen(3000,()=>{
    console.log("Listning on port 3000..");
})

