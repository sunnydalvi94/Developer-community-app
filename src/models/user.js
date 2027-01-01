import mongoose from 'mongoose';
const { Schema } = mongoose;

const userSchema = new Schema({
    firstName: {
        type: String,

    },
    lastName: {
        type: String,

    }
    , email: {
        type: String,

    },
    age: {
        type: Number,

    },
    gender: {
        type: String,

    },
    password:{
        type : String,
    },
    photoUrl:{
        type:String
    },
    about:{
        type:String
    },
    skills:{
        type:[String]
    }

});


export const User = mongoose.model("users",userSchema);