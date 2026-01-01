import { Router } from 'express';
import {verifyJWT} from "../middlewares/auth.middleware.js"
import {upload} from "../middlewares/multer.middleware.js"
import {
    createPlaylist,
    deletePlaylist,
    getAllPlaylists,
    getPlaylistById,
    updatePlaylist,
} from "../controllers/playlist.controller.js"

const router = Router();

router.route("/").post(verifyJWT, upload.single("coverImage"), createPlaylist);
router.route("/").get(verifyJWT, getAllPlaylists);
router.route("/:playlistId").get(verifyJWT, getPlaylistById);
router.route("/:playlistId").put(verifyJWT, updatePlaylist);
router.route("/:playlistId").delete(verifyJWT, deletePlaylist);

export default router;