import express from "express";
import isAuth from "../Middleware/isAuth.js";
import { upload } from "../Middleware/multer.js";
import { analyzeResume } from "../Controllers/interview.controller.js";



const interviewRouter = express.Router();

interviewRouter.post("/", isAuth, upload.single("resume"),analyzeResume);

export default interviewRouter;
