import { Router } from "express";
import { ingestProxy } from "../proxy/ingest.proxy";


const router = Router()

router.post("", ingestProxy)

export default router