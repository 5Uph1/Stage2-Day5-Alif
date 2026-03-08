import express from "express"
import { router } from './routes/stock-route'
import { routerS } from './routes/supplier'

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/api/v1", router)
app.use("/api/supplier", routerS)

app.use((err:any, req:any, res:any, next:any) => {
    console.log(err)
    res.status(err.status || 500).json({error: err.message || "Internal server error"})
})

app.listen(PORT, () => {
    console.log('server is running')
})