import express from "express";
import { routerA } from "./routes/auth";

const app = express()
const PORT = 3000

app.use(express.json())

app.use('/api/v2', routerA)

app.listen(PORT, ()=>{
    console.log('Server is running')
})

