import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Screen from "./models/Screen.js";
import Playlist from "./models/Playlist.js";

dotenv.config();

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding");

    await User.deleteMany({});
    await Screen.deleteMany({});
    await Playlist.deleteMany({});

    await User.create({
      email: "admin@example.com",
      password: "Admin123!",
      role: "ADMIN",
    });

    await Screen.insertMany([{ name: "Lobby" }, { name: "Conference Room" }]);

    await Playlist.create({
      name: "Morning Mix",
      itemUrls: ["https://pixabay.com/music/search/morning/"],
    });

    console.log("Seed complete");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

runSeed();
