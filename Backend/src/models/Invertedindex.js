import mongoose from "mongoose";

const invertedIndexSchema= new mongoose.Schema({
    word : {
        type:String,
        required:true,
        unique:true
    },
    pages:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Page"
    }]
});

const InvertedIndex=mongoose.model("InvertedIndex", invertedIndexSchema);

export default InvertedIndex;