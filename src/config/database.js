import mongoose from "mongoose";

export const connectDb = async ()=>{
     await mongoose.connect("mongodb+srv://dalvisunny125_db_user:wG02zi34wSTioxjq@cluster0.kpwm5ah.mongodb.net/dev-tinder");
}
connectDb().then(()=>{
    console.log('database connected')
}).catch(err=> {
    console.error(err);
})