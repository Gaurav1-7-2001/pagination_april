const mongoose = require('mongoose');

const mongo_uri='mongodb://localhost:27017/voting_data'
mongoose.connect(mongo_uri);

const db = mongoose.connection;

db.on('connected',()=>{
    console.log("connected to mongodb...");
})

db.on('disconnected',()=>{
    console.log("disconnected to mongodb...");
})

db.on('error',(err)=>{
    console.log("error to mongodb...",err);

});


module.exports=db;