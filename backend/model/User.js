const mongoose = require("mongoose");
const type = require("mongoose/lib/schema/operators/type");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {
        type: String,
         require: [true, 'Please provide your username'],
        
    },
    roles: {
        User: {
            type: Number,
            default: 2001
        },
        Editor: {
            type: Number,
            Admin: Number
        },   
    },
    password:{
        type:String,
         require: [true, 'Please provide your password'],
    },
    email:{
        type: String,
        unique: true,
        require: [true, 'Please provide your email'],
    },
    refreshToken: String

});

module.exports = mongoose.model("User", userSchema);