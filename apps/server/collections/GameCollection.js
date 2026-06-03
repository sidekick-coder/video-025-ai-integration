import Collection from "../database.js";
import { createPrompt, executePrompt } from "../services/ai.js";
import { createState } from "../utils/createState.js";
import { getGameResult } from "../utils/getGameResult.js";

class GameCollection extends Collection {
    constructor() {
        super("games")
    }

    async addAiAction(id) {
        const game = this.findById(id)

        if (game.status !== 'playing') {
            throw new Error("Game already ended");
        }

        const state = game.state
        const newState = createState(state[0])
        const side = game.player_side === 0 ? 1 : 0

        const positons = Object
            .keys(newState)
            .filter(k => newState[k] === null)

        const input = {
            state: JSON.stringify(newState),
            available_positions: positons,
            side: side
        }

        console.log('ai input', input)

        const prompt = createPrompt('game', {
            state: JSON.stringify(newState),
            available_positions: JSON.stringify(positons),
            side: side
        })

        const output = await executePrompt(prompt)

        console.log('ai output', output)

        if (output.position === null) {
            console.log('ai return invalid action')
            return
        }

        newState[output.position] = side

        state.unshift(newState)

        this.updateById(id, { state })

        this.updateStatus(id)
    }

    updateStatus(id){
        const game = this.findById(id)
    
        const { status, winner } = getGameResult(game.state[0])
    
        this.updateById(id, { status, winner })
    }
}

export default new GameCollection()