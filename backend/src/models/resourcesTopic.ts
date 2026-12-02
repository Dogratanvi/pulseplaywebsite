import { model, Schema } from "mongoose";

const resourcesTopic = new Schema({
  title: String,
  label: String,
});

const ResourcesTopic = model("resourcesTopic", resourcesTopic);

export { ResourcesTopic };
