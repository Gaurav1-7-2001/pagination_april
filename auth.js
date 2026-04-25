const passport =require('passport');
const localStrategy= require('passport-local').Strategy;
const Person =require('./model/Person');

passport.use(
    new localStrategy(
        async(userName,password,done)=>{
try {
    
            const user =await Person.findOne({username:userName});
            if(!user){
                return done(null,false,{message:"user not found"})
            }
            const checkPass =await user.comparePassword(password);
            if(checkPass){
                return done(null,user);
            }else{
                return done(null,false,{message:"invalid password..."})
            }

} catch (error) {
return done(error);    
}
        }
    )
)

module.exports =passport;