import { model, Schema } from "mongoose";

const BlogCategorySchema = new Schema({
  title: String,
});

const BlogCategory = model("BlogCategory", BlogCategorySchema);

export { BlogCategory };
