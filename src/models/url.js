const mongoose = require('mongoose')
const shortid = require('shortid')
const validator = require('validator')

const urlSchema = new mongoose.Schema({
    longUrl:{
        type:String,
        required:true,
        validate(value){
            if(!validator.isURL(value)){
                throw new Error('Invalid URL')
            }
        }
    },
    shortUrl:{
        type:String,
        required:true,
        default:shortid.generate
    },
    clicks:{
        type:Number,
        default:0
    }
})
const URL=mongoose.model('URL',urlSchema)
module.exports=URL