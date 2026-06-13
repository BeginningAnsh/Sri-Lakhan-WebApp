import { Router } from "express";
import { getInquiries, updateInquiryStatus } from "../controllers/inquiryController";

const router = Router();

// Accept both structural mappings to prevent route resolution faults
router.get("/", getInquiries);

// Dynamic status update mapping routing channel alignment
router.put("/:id/status", updateInquiryStatus);

export default router;