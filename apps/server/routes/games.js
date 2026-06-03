import { Router } from "express";
import fs from 'fs'
import Collection from "../database.js";
import { getGameResult, getStatus } from '../utils/getGameResult.js'
import { createState } from '../utils/createState.js'
import path from "path";
import { createPrompt, executePrompt } from "../services/ai.js";
import GameCollection from "../collections/GameCollection.js";

const router = Router()

router.get('/', (req, res) => {
    const games = GameCollection.list()

    res.json(games)
})

router.get('/:id', (req, res) => {
    const game = GameCollection.findById(req.params.id)

    res.json(game)
})

router.post('/', async (req, res) => {
    const payload = req.body || {}

    const length = GameCollection.list().length + 1

    payload.name = payload.name || `Game ${length}`
    payload.player_side = Math.floor(Math.random() * 2)
    payload.status = "playing"
    payload.winner = null
    payload.state = [createState()]
    payload.start_side = Math.floor(Math.random() * 2)

    let game = GameCollection.create(payload)

    if (game.start_side === game.player_side) {
        return res.json(game)
    }

    await GameCollection.addAiAction(game.id)

    game = GameCollection.findById(game.id)

    return res.json(game)
})

router.patch('/:id', (req, res) => {
    const id = req.params.id
    const payload = req.body

    GameCollection.updateById(id, {
        name: payload.name
    })

    res.json({ success: true })
})

router.delete('/:id', (req, res) => {
    const id = req.params.id

    GameCollection.deleteById(id)

    res.json({ success: true })
})


router.post('/:id/action', async (req, res) => {
    const position = req.body.position
    const id = req.params.id

    let game = GameCollection.findById(id)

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

    state.unshift(newState)

    GameCollection.updateById(id, { state })

    GameCollection.updateStatus(id)

    game = GameCollection.findById(id)

    if (game.status === 'playing') {
        await GameCollection.addAiAction(game.id)
    }

    res.json({ success: true })
})

export default router