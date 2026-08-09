import express, { json } from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import { dbConnect } from "./src/db/index.js"
import { userRoutr } from "./src/router/auth.route.js"
import { resturentRouter } from "./src/router/restaurant.route.js"
import { foodRouter } from "./src/router/food.route.js"
import { cartRouter } from "./src/router/cart.route.js"
import { orderRouter } from "./src/router/order.route.js"

import cors from "cors";


dotenv.config()

const app = express()
const port = process.env.PORT || 8080


app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
//test
app.get('/', (req, res) => {
    res.send('Hello World!')
})

dbConnect()

//route

app.use("/api/user",userRoutr)
app.use("/api/resturent",resturentRouter)
app.use("/api/resturent",foodRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
}) 