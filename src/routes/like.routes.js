import { Router } from "express";
import {verifyJWT} from "../middlewares/auth.middleware.js"
import {upload} from "../middlewares/multer.middleware.js"
import {
    toggleVideoLike,
    toggleCommentLike,
    getLikedVideos,
    toggleTweetLike
} from "../controllers/like.controller.js"

const router = Router();
router.route("/video/:videoId").post(verifyJWT, toggleVideoLike);
router.route("/comment/:commentId").post(verifyJWT, toggleCommentLike);
router.route("/tweet/:tweetId").post(verifyJWT, toggleTweetLike);
router.route("/videos/liked").get(verifyJWT, getLikedVideos);

export default router;