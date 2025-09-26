import { Router } from "express";
import { uploadVideo } from "../controllers/video.controller.js";
import { upload } from "../middleware/multer.middleware.js";

const router = Router();

router.route("/upload").post(
    upload.single("video"),
    uploadVideo
);

export default router;
