import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    status: "OK",
    message: "Agentic Commerce Backend Running",
  });
});

export default router;
