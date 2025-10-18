import mongoose from "mongoose";

const screenSchema = new mongoose.Schema({
  name: { type: String, required: true },
  isActive: { type: Boolean, default: true },
});
screenSchema.index({ name: "text" });
export default mongoose.model("Screen", screenSchema);
