<script setup>
import { fetcher } from '@/utils/fetcher';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const games = ref([])
const name = ref('')
const saving = ref(false)

async function load() {
    const response = await fetcher.get('/api/games')

    games.value = response
}

async function create(){
    saving.value = true

    const game = await fetcher.post('/api/games', {
        name: name.value
    })

    name.value = ''

    saving.value = false
    
    router.push(`/games/${game.id}`)

}

async function destroy(id){
    const index = games.value.findIndex(g => g.id === id)

    games.value.splice(index, 1)

    await fetcher.delete(`/api/games/${id}`)
}

onMounted(load)

</script>
<template>
    <div class="w-dvw max-w-2xl mx-auto p-5">
        <div class="flex flex-col">
            <div class="mb-4 flex flex-col gap-y-2">
                <h1 class="text-purple-500 text-4xl font-bold">Games</h1>
                <h2 class="text-zinc-200">List of all your games</h2>
            </div>

            <div class="w-full mb-10 flex gap-x-4">
                <input v-model="name" type="text" placeholder="Name" class="flex-1 outline-none bg-zinc-700 px-4 py-3 rounded">
                <button 
                    class="text-sm bg-purple-500 rounded px-4 py-2" 
                    :class="[saving ? 'animate-pulse' : '']"
                    :disabled="saving"
                    @click="create" 
                >
                    {{ saving ? 'Creating...' : 'Create' }}
                </button>
            </div>

            <div v-if="!games.length" class="bg-zinc-800 rounded text-center text-zinc-500 w-full p-4">
                No games yet
            </div>
            <div v-else class="flex flex-col gap-y-4">
                <div v-for="g of games" class="bg-zinc-800 rounded w-full p-4 flex items-center">
                    <div class="flex-1">
                        {{  g.name }}
                    </div>
                    <div class="flex gap-x-2">
                        <router-link class="text-sm bg-purple-500 rounded px-4 py-2" :to="`/games/${g.id}`">
                            View
                        </router-link>
                        <button class="text-sm bg-red-500 rounded px-4 py-2" @click="destroy(g.id)">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>