import express from "express";
import Playlist from "../models/Playlist.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

/**
 * @swagger
 * /playlists:
 *   get:
 *     summary: Get all playlists
 *     tags: [Playlists]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Success }
 */
router.get("/", auth(), async (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;
  const pageNum = Number(page) || 1;
  const limitNum = Number(limit) || 10;

  const query = { name: new RegExp(String(search), "i") };
  const playlists = await Playlist.find(query)
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  const formatted = playlists.map((p) => ({
    _id: p._id,
    name: p.name,
    itemCount: p.itemUrls ? p.itemUrls.length : 0,
    url: p.itemUrls,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
  }));
  res.json(formatted);
});

/**
 * @swagger
 * /playlists:
 *   post:
 *     summary: Create playlist
 *     tags: [Playlists]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               itemUrls: { type: array, items: { type: string } }
 *     responses:
 *       200: { description: Created }
 *       400: { description: Invalid data }
 */
router.post("/", auth(["EDITOR", "ADMIN"]), async (req, res) => {
  try {
    const playlist = await Playlist.create(req.body);
    res.json(playlist);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /playlists/{id}:
 *   delete:
 *     summary: Delete a playlist
 *     tags: [Playlists]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The playlist id
 *     responses:
 *       200: { description: Deleted }
 *       404: { description: Not found }
 */
router.delete("/:id", auth(["EDITOR", "ADMIN"]), async (req, res) => {
  try {
    const deleted = await Playlist.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Playlist not found" });
    res.json({ message: "Playlist deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
