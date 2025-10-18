import express from "express";
import Screen from "../models/Screen.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

/**
 * @swagger
 * /screens:
 *   get:
 *     summary: Get all screens
 *     tags: [Screens]
 *     parameters:
 *       - name: search
 *         in: query
 *         schema: { type: string }
 *         description: Search by name
 *       - name: page
 *         in: query
 *         schema: { type: integer }
 *         description: Page number
 *       - name: limit
 *         in: query
 *         schema: { type: integer }
 *         description: Items per page
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", auth(), async (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;
  const pageNum = Number(page) || 1;
  const limitNum = Number(limit) || 10;

  const query = { name: new RegExp(String(search), "i") };
  const screens = await Screen.find(query)
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);
  res.json(screens);
});

/**
 * @swagger
 * /screens:
 *   post:
 *     summary: Create a screen
 *     tags: [Screens]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *     responses:
 *       200: { description: Screen created }
 *       400: { description: Invalid data }
 */
router.post("/", auth(["EDITOR", "ADMIN"]), async (req, res) => {
  try {
    const screen = await Screen.create({ name: req.body.name });
    res.json(screen);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /screens/{id}:
 *   put:
 *     summary: Toggle screen status (active/inactive)
 *     tags: [Screens]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Status toggled }
 */
router.put("/:id", auth(["EDITOR", "ADMIN"]), async (req, res) => {
  const screen = await Screen.findById(req.params.id);
  if (!screen) return res.status(404).json({ message: "Screen not found" });
  screen.isActive = !screen.isActive;
  await screen.save();
  res.json(screen);
});

export default router;
