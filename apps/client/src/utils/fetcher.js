const BASE_URL = 'http://localhost:3333'


/**
 * 
 * @param {string} path 
 * @param {RequestInit} options 
 * @returns 
 */
async function request(path, options) {
    const url = new URL(BASE_URL)

    url.pathname = path

    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-type': 'application/json'
        },
    })

    return response.json()
}

async function get(path, options) {
    return request(path, {
        ...options,
        method: 'GET',
    })
}

async function post(path, data, options) {
    return request(path, {
        ...options,
        body: JSON.stringify(data),
        
        method: 'POST'
    })
}

async function destroy(path, options) {
    return request(path, {
        ...options,
        method: 'DELETE',
    })
}

export const fetcher = {
    request,
    get,
    destroy,
    delete: destroy,
    post
}