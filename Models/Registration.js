import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
    name: {type: String, required: true,},
    email: {type: String, required: true,},
    schno : {type: Number,required: true,},
    rollno : { type: String,required: true,},
    section :{ type: String,required: true,},
    branch : {type: String,required: true,},
    mobno : {type: Number,required: true,},
    whatno : {type : Number,required : true,}
});

export const UserRegistration = mongoose.model('UserRegistration', registrationSchema);

