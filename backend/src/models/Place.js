const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  title:{type:String,required:true,trim:true,maxlength:120},
  category:{type:String,enum:['historic','abandoned','cinema','station','shop','building','landmark','industrial','other'],default:'other'},
  city:{type:String,required:true,trim:true}, address:{type:String,required:true,trim:true},
  description:{type:String,required:true,trim:true,maxlength:1200}, history:{type:String,default:'',trim:true,maxlength:3000},
  yearEstablished:{type:Number,min:0,max:2100}, yearClosed:{type:Number,min:0,max:2100},
  imageUrl:{type:String,default:''}, latitude:{type:Number,min:-90,max:90}, longitude:{type:Number,min:-180,max:180},
  status:{type:String,enum:['pending','published','rejected'],default:'pending',index:true},
  submittedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  curatorNote:{type:String,default:'',maxlength:500}
},{timestamps:true});
placeSchema.index({title:'text',city:'text',description:'text',history:'text'});
module.exports=mongoose.model('Place',placeSchema);
