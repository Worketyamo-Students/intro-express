import { Router } from "express";
import products from "../controllers/produits.controllers.js";

const productRouter = Router()

productRouter.get("/produits", products.get)

export {productRouter}