import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    author:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User",
      required: true
    },
    content:{
      type: String,
      required: true,
    },
    imageUrl: String,
    likes: {
      type: Number,
      default: 0
    }
  },{
    timestamps: true
  }
)

postSchema.index({
  author: 1,
  createdAt: -1,
});

export const Post = mongoose.model("Post",postSchema);