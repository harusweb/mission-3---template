import { Router } from "express";
import {
  respondToInterview,
  startMockInterview,
} from "../controllers/interviewController.js";

const router = Router();

router.post("/start", startMockInterview);
router.post("/respond", respondToInterview);

export default router;
