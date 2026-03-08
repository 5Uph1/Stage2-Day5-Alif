import express from "express"
import { addStock } from "../controllers/stock-controller"
import { authenticate } from "../middlewares/auth"

export const router = express.Router()

router.post('/suppliers/stock', authenticate ,addStock)