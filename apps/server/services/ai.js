import OpenAI from "openai";
import path from 'path'
import fs from 'fs'
import { template } from "lodash-es";
import Collection from "../database.js";

const client = new OpenAI({
    apiKey: process.env.OPEN_AI_KEY
});

const threadCollection = new Collection('threads')

const prompts = {
    game: fs.readFileSync(path.resolve(import.meta.dirname, '..', 'prompts', 'game.md'))
}

export function createPrompt(id, data) {
    const prompt = prompts[id]

    if (!prompt) throw new Error('prompt not found')

    const compiled = template(prompt, {
        interpolate: /{{([\s\S]+?)}}/g // use format {{var}}
    })

    return compiled(data)
}

export async function executePrompt(input) {
    const response = await client.responses.create({
        model: "gpt-5.5",
        input: input,
    });

    threadCollection.create(response)

    let json = response.output_text

    return JSON.parse(json)
}

