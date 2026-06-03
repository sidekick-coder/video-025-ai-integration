import { randomUUID } from 'crypto'
import fs from 'fs'
import path from 'path'

const DATA_FOLDER = path.resolve(import.meta.dirname, 'data')

export default class Collection {

    /** @type {string | undefined} */
    filename = undefined
    
    /** @type {any[]} */
    data = []

    constructor(name) {
        this.filename = path.resolve(DATA_FOLDER, `${name}.json`)

        if (!fs.existsSync(this.filename)) {
            return this.save([])
        }

        const text = fs.readFileSync(this.filename, 'utf-8')

        this.data = JSON.parse(text)
    }

    save() {
        const text = JSON.stringify(this.data, null, 4)

        fs.writeFileSync(this.filename, text)
    }

    /**
     * 
     * @returns {Recrod<string, any>[]}
     */
    list() {
        return this.data
    }

    create(payload) {
        payload.id = randomUUID()

        this.data.push(payload)

        this.save()

        return payload
    }

    findById(id){
        const item = this.data.find(i => i.id == id)

        if (!item) throw new Error('Not found')

        return item
    }

    updateById(id, payload) {
        const item = this.data.find(i => i.id == id)

        if (!item) throw new Error('Not found')

        Object.assign(item, payload)

        this.save()
    }

    deleteById(id){
        const index = this.data.find(i => i.id == id)

        if (index === -1) throw new Error('Not found')

        this.data.splice(index, 1)

        this.save()
    }
}