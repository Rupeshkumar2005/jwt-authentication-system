const mongoose=require('mongoose')

function connectToDb(){
    mongoose.connect(process.env.MONGOOSE_URL)
     .then(()=>{
        console.log("mongodb connected successfuly")
    })
    .catch((err)=>{
        console.error("mongodb connection failled ", err);
    });
}

module.exports=connectToDb