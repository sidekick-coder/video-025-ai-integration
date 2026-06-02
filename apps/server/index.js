import express from 'express'

const PORT = 3000
const HOST = 'localhost'

const app = express()

app.get('/', (req, res) => {
    res.json({
        message: 'hello word'
    })
})

app.listen(PORT, HOST, (error) => {
    if (error) {
        console.error(error)
        return
    }
    
    console.log(`server runing on: http://${HOST}:${PORT}`)
})