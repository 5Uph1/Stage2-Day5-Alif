import express from "express";
import { register, login, products, addProduct } from "../controllers/supplier";
import { authenticate } from "../middlewares/auth-supplier";

export const routerS = express.Router()

routerS.post("/suppliers/register", register)
routerS.post("/suppliers/login", login)
routerS.get("/suppliers/products", authenticate, products)
routerS.post("/product/add", authenticate, addProduct)