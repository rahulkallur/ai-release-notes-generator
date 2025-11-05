import { Router } from "express";
import { getReleaseNotes } from "../controller/releaseNotes.controller";

const router = Router();

router.get("/", getReleaseNotes);

export default router;