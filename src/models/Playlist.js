import mongoose from "mongoose";
import validator from "validator";

const playlistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  itemUrls: {
    type: [String],
    validate: {
      validator: function (v) {
        return v.every((url) => validator.isURL(url)) && v.length <= 10;
      },
      message: "Playlist must contain ≤ 10 valid URLs.",
    },
  },
});

playlistSchema.virtual("itemCount").get(function () {
  return this.itemUrls.length;
});
playlistSchema.index({ name: "text" });
export default mongoose.model("Playlist", playlistSchema);
