import rateLimit from "express-rate-limit";

export const messageRateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 menit
  limit: 2, // maksimal 2 request per 5 menit per IP
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Terlalu banyak pesan dikirim. Maksimal 2 pesan setiap 5 menit, silakan coba lagi nanti.",
  },
});
