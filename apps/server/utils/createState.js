export function createState(payload) {
    return JSON.parse(JSON.stringify({
        a1: null,
        a2: null,
        a3: null,

        b1: null,
        b2: null,
        b3: null,

        c1: null,
        c2: null,
        c3: null,
        ...payload
    }))
}