import { Router } from "express";
import Collection from "../database.js";

const router = Router()
const collection = new Collection('games')

router.get('/', (req, res) => {
    const games = collection.list()

    res.json(games)
})

router.get('/:id', (req, res) => {
    const game = collection.findById(req.params.id)

    res.json(games)
})

router.post('/', (req, res) => {
    const payload = req.body

    const game = collection.create(payload)

    res.json(game)
})

router.patch('/:id', (req, res) => {
    const id = req.params.id
    const payload = req.body

    collection.updateById(id, payload)

    res.json({ success: true })
})

router.delete('/:id', (req, res) => {
    const id = req.params.id

    collection.deleteById(id)

    res.json({ success: true })
})

export default router