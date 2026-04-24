import express from "express"
import userRoute from "./src/routes/users.routes.js"
import { productRouter } from "./src/routes/produit.routes.js";
const app = express();

const PORT = 3000;
app.use('/users', userRoute)
app.use('/produits', productRouter)


app.listen(PORT, () => {
  console.log(`le server tourne sur l'adresse http://localhost:${PORT}`);
});
