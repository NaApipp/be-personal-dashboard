import { Router } from 'express';
import {
  addMessage,
  getMessage,
} from "../controllers/messageControllers";
import { authMiddleware } from "../middleware/authMiddleware";
import { messageRateLimiter } from "../middleware/rateLimitMiddleware";

const router = Router();
// message routes
router.post("/message", messageRateLimiter, addMessage); // public - form kontak (rate limit: 2x5 menit)
router.get("/message", authMiddleware, getMessage); // protected - perlu Bearer token

export default router;
