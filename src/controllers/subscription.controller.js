import mongoose, {isValidObjectId} from "mongoose"
import {User} from "../models/user.model.js"
import { Subscription } from "../models/subscription.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/Apiresponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"


const toggleSubscription = asyncHandler(async (req, res) => {
    const {channelId} = req.params
    // TODO: toggle subscription
    const subscriberId = req.user?._id;
    if(!isValidObjectId(channelId)){
        throw new ApiError(400, "Invalid channelId")
    }
    if (!subscriberId) {
        throw new ApiError(401, "Unauthorized");
    }
    if (channelId.toString() === subscriberId.toString()) {
        throw new ApiError(400, "You cannot subscribe to your own channel");
    }
    const existingSubscription = await Subscription.findOne({
        subscriber: subscriberId,
        channel: channelId
    });

    if (existingSubscription) {
        await Subscription.deleteOne({
            subscriber: subscriberId,
            channel: channelId
        });
        return res.status(200).json(new ApiResponse(200, "Unsubscribed successfully"));
    } else {
        await Subscription.create({
            subscriber: subscriberId,
            channel: channelId
        });
        return res.status(200).json(new ApiResponse(200, "Subscribed successfully"));
    }
})

// controller to return subscriber list of a channel
const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    const {channelId} = req.params
    if(!isValidObjectId(channelId)){
        throw new ApiError(400, "Invalid channelId")
    }
        const subscribers = await Subscription.find({ channel: channelId })
        .populate("subscriber", "username fullName avatar")
        .sort({ createdAt: -1 });
    return res.status(200).json(new ApiResponse(200, "Subscribers fetched successfully", subscribers))

})

// controller to return channel list to which user has subscribed
const getSubscribedChannels = asyncHandler(async (req, res) => {
    const { subscriberId } = req.params
    if(!isValidObjectId(subscriberId)){
        throw new ApiError(400, "Invalid subscriberId")
    }
    const subscribers = await Subscription.find({ channel: subscriberId})
        .populate("subscriber", "username fullName avatarUrl")
    return res.status(200).json(new ApiResponse(200, "Subscribers fetched successfully", subscribers))
})

export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
}