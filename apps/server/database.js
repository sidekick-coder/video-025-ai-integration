import { randomUUID } from 'crypto'
import fs from 'fs'
import path from 'path'

const DATA_FOLDER = path.resolve(import.meta.dirname, 'data')

export default class Collection {

    /** @type {string | undefined} */
    filename = undefined

    constructor(name) {
        this.filename = path.resolve(DATA_FOLDER, `${name}.json`)

        if (!fs.existsSync(this.filename)) {
            this.save([])
        }
    }

    save(data) {
        const text = JSON.stringify(data, null, 4)

        fs.writeFileSync(this.filename, text)
    }

    /**
     * 
     * @returns {Recrod<string, any>[]}
     */
    list() {
        const text = fs.readFileSync(this.filename, 'utf-8')

        return JSON.parse(text)
    }

    create(data) {
        data.id = randomUUID()

        const items = this.list()

        items.push(data)

        this.save(items)

        return data
    }

    findById(id){
        const items = this.list()

        const item = items.find(i => i.id == id)

        if (!item) throw new Error('Not found')

        return item
    }

    updateById(id, data) {
        const items = this.list()

        const item = items.find(i => i.id == id)

        if (!item) throw new Error('Not found')

        Object.assign(item, data)

        this.save(items)
    }

    deleteById(id){
        const items = this.list()

        const index = items.find(i => i.id == id)

        if (index === -1) throw new Error('Not found')

        items.splice(index, 1)

        this.save(items)
    }
}