import { isValidObjectId } from "mongoose"
import { Tweet } from "../models/tweet.models.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/Apiresponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const createTweet = asyncHandler(async (req, res) => {
    //TODO: create tweet
    const userId = req.user._id;
    const { content } = req.body;

    if(!content || content.trim() === "") {
        throw new ApiError(400, "Tweet content cannot be empty");
    }

    const tweet = await Tweet.create({
        content: content.trim(),
        owner: userId
    })
    return res.status(201).json(new ApiResponse(201, "Tweet created successfully", tweet));
})

const getUserTweets = asyncHandler(async (req, res) => {
    // TODO: get user tweets
    const userId = req.user?._id;
    const tweets = await Tweet.find({ owner: userId });
    if(!tweets) {
        throw new ApiError(404, "No tweets found for this user");
    }
    return res.status(200).json(new ApiResponse(200, "User tweets fetched successfully", tweets));
})

const updateTweet = asyncHandler(async (req, res) => {
    //TODO: update tweet
    const userId = req.user?._id;
    const { tweetId } = req.params;
    const { content } = req.body;
    
    if(!isValidObjectId(tweetId)) {
        throw new ApiError(400, "Invalid tweet ID");
    }
    if(!content || content.trim() === "") {
        throw new ApiError(400, "Tweet content cannot be empty");
    }
    const tweet = await Tweet.findOneAndUpdate(
        { _id: tweetId,  owner: userId },
        {
            $set: {
                content: content.trim(),
            }
        },
        { new: true }
    )
    if (!tweet) {
    throw new ApiError(404, "Tweet not found or you are not authorized");
    }
    return res.status(200).json(new ApiResponse(200, "Tweet updated successfully", tweet));
})

const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet
    const userId = req.user?._id;
    const { tweetId } = req.params;
    
    if(!isValidObjectId(tweetId)) {
        throw new ApiError(400, "Invalid tweet ID");
    }
    const tweet = await Tweet.findOneAndDelete({ _id: tweetId,  owner: userId });
    if (!tweet) {
        throw new ApiError(404, "Tweet not found or you are not authorized");
    }
    return res.status(200).json(new ApiResponse(200, "Tweet deleted successfully", null));
})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}
