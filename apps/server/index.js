import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import gamesRouter from './routes/games.js'

const PORT = 3333
const HOST = 'localhost'

const app = express()

app.use(cors({ origin: '*' }))
app.use(express.json())

app.use('/api/games', gamesRouter)

app.listen(PORT, HOST, (error) => {
    if (error) {
        console.error(error)
        return
    }
    
    console.log(`server runing on: http://${HOST}:${PORT}`)
})