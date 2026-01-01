import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware";
import { createTweet, getUserTweets, updateTweet, deleteTweet } from "../controllers/tweet.controller.js";

const router = Router();

router.use(verifyJWT); //apply verifyJwt to all controller in this route

router.route("/").post(createTweet);
router.route("/user/:userId").get(getUserTweets);
router.route("/:tweetId").patch(updateTweet).delete(deleteTweet);

export default router;