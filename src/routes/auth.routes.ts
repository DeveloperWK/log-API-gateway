import { Router } from "express";

import { createApiKeyProxy, loginProxy, registerProxy } from "../proxy/auth.proxy";


const router = Router()

router.post("/create-key", createApiKeyProxy)
router.post("/login", loginProxy)
router.post("/register", registerProxy)

export default router