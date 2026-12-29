const mongoose = require("mongoose");

const leaveRequestSchema = new mongoose.Schema(
  {
   
    requestId: {
      required:true,
    type: String,
     unique: true
   },

    employeeId : {
      type:String,
      required:true,
      trim:true
    },

    employeeName: {
      type:String,
      required:true,
      trim:true

    },

     leaveTypeName: {
      type:String,
      required:true
     
    },
    
    startDate :{
      type:Date,
      required:true
    },

    endDate : {
      type:Date,
      required:true
    },

     durationType: {
      type: String,
      required: true,
      enum: ["Full Day", "First Half", "Second Half"],
      maxlength: 20,
    },

    totalDays :{
      type:Number,
      required:true,
      min:0.5

    },

    reason:{
      type:String,
      required :true,
      maxlength:500
    },

    status:{
      type:String,
      enum:["PENDING","APPROVED","REJECTED"],
      default:"PENDING"

    },

     supportingDocument: {
      type: String
      
    },

     overlapDetected: {
      type: Boolean,
      required: true,
      default: false,
    },

    


  }
)
  
const LeaveRequest = mongoose.model("LeaveRequest", leaveRequestSchema);

module.exports = LeaveRequest;