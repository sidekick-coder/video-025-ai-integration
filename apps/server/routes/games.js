import { Router } from "express";
import Collection from "../database.js";
import { getGameResult } from '../utils/getGameResult.js'
import { createState } from '../utils/createState.js'

const router = Router()
const collection = new Collection('games')

router.get('/', (req, res) => {
    const games = collection.list()

    res.json(games)
})

router.get('/:id', (req, res) => {
    const game = collection.findById(req.params.id)

    res.json(game)
})

router.post('/', (req, res) => {
    const payload = req.body || {}

    const length = collection.list().length + 1

    payload.name = payload.name || `Game ${length}`
    payload.player_side = Math.floor(Math.random() * 2)
    payload.status = "playing"
    payload.winner = null
    payload.state = [createState()]

    const game = collection.create(payload)

    res.json(game)
})

router.patch('/:id', (req, res) => {
    const id = req.params.id
    const payload = req.body

    collection.updateById(id, {
        name: payload.name
    })

    res.json({ success: true })
})

router.delete('/:id', (req, res) => {
    const id = req.params.id

    collection.deleteById(id)

    res.json({ success: true })
})


router.post('/:id/action', (req, res) => {
    const position = req.body.position
    const id = req.params.id

    const game = collection.findById(id)

    if (game.status !== 'playing') {
        throw new Error("Game already ended");
    }

    const playerSide = game.player_side || 0
    const state = game.state
    const newState = createState(state[0])

    if (newState[position] !== null) {
        const error = new Error("position alredy take");

        Object.assign({ position, newState })

        throw error;
    }

    newState[position] = playerSide

    const emptyPositions = Object.keys(newState).filter((k) => newState[k] === null)

    if (emptyPositions.length) {
        const index = Math.floor(Math.random() * emptyPositions.length)
        
        const key = emptyPositions[index]

        newState[key] = playerSide === 0 ? 1 : 0
    }

    const result = getGameResult(newState)

    state.unshift(newState)

    collection.updateById(id, {
        state,
        status: result.status,
        winner: result.winner
    })

    res.json({ success: true })
})

export default router