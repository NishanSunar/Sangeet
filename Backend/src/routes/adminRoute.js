import { Router } from "express";

import { createSong, deleteSong, checkAdmin, createAlbum, deleteAlbum} from "../controller/adminController.js";
import { protectRoute, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/check", protectRoute, requireAdmin, checkAdmin)

router.post("/songs",protectRoute, requireAdmin, createSong)
router.delete("/songs/:id", protectRoute, requireAdmin, deleteSong)

router.post("/albums",protectRoute, requireAdmin, createAlbum)
router.delete("/albums/:id", protectRoute, requireAdmin, deleteAlbum)

export default router