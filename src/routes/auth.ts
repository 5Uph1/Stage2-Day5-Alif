import express from "express";
import { authenticate } from "../middlewares/auth";
import { login, register } from "../controllers/auth";

export const routerA = express.Router()

routerA.post("/register", register);
routerA.post("/login", login);

routerA.get('/me', authenticate, (req,res) => {
    res.json({ message: "Protected route"})
})