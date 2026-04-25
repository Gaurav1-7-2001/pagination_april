const mongoose =require('mongoose');
const bcrypt =require('bcrypt');
const personSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    gender:{
        type:String,
        enum:['male','female',"other"],
        required:true
    },
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

personSchema.pre('save',async function(next){

    const person=this;

    if(!person.isModified('password'))
    {
        return next();
    }
    try {
     
        const salt =await bcrypt.genSalt(5);
        const hashPass =await bcrypt.hash(this.password,salt);
        this.password =hashPass;
        next();
        
    } catch (error) {
        return next(error);

    }
})

personSchema.methods.comparePassword=async function(candidatePass){

    try {
        const verifyPass = await bcrypt.compare(candidatePass,this.password);
        return verifyPass;
    } catch (error) {
        throw(error);
    }
}


const Person = mongoose.model('Person',personSchema);

module.exports=Person;