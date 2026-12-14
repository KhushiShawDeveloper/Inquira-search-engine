import mongoose from "mongoose";

const pageSchema=new mongoose.Schema({
    url: {
        type:String,
        required:true,
        unique:true
    },
    title: {
        type:String,
        default:""
    },
    description: {
        type:String,
        default:""
    },
    headings: [{
        type:String,
    }],
    content: {
        type:String,
        default:""
    },
    links: [{
        type:String,
    }],
    images:[{
    src: {
      type: String,
      trim: true
    },
    alt: {
      type: String,
      default: ""
    },
    title: {
      type: String,
      default: ""
    }
    }],
    crawledAt: {
        type:Date,
        default:Date.now
    }
});

const Page= mongoose.model("Page", pageSchema);

export default Page;