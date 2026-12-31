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

});


export const User = mongoose.model("users",userSchema);