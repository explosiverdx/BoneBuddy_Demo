import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const uploadVideo = asyncHandler(async (req, res) => {
    const videoLocalPath = req.file?.path;

    if (!videoLocalPath) {
        throw new ApiError(400, "Video file is missing");
    }

    const video = await uploadOnCloudinary(videoLocalPath);

    if (!video) {
        throw new ApiError(400, "Error while uploading video");
    }

    return res.status(200).json(
        new ApiResponse(200, { url: video.url }, "Video uploaded successfully")
    );
});

export { uploadVideo };
