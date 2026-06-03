<script setup>
import { fetcher } from '@/utils/fetcher';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import IconTimes from './IconTimes.vue';
import IconCircle from './IconCircle.vue';

const route = useRoute('/games/:id')
const gameId = route.params.id

const game = ref()
const loading = ref(false)
const side = ref(0)
const state = ref({})

async function load() {
    loading.value = true 

    const response = await fetcher.get(`/api/games/${gameId}`)

    game.value = response
    side.value = response.player_side || 0

    if (response.state) {
        state.value = {
            ...state.value,
            ...response.state[0]
        }
    }

    await new Promise(resolve => setTimeout(resolve, 500))

    loading.value = false
}

async function action(position) {
    if (loading.value) return 

    if (game.value.status !== 'playing') {
        return alert('game already ended')
    }

    if (state.value[position] !== null) {
        return alert('position taken')
    }

    state.value[position] = side.value

    loading.value = true

    await fetcher.post(`/api/games/${gameId}/action`, {
        position
    })

    await load()
}

onMounted(load)

</script>
<template>
    <div class="w-dvw max-w-2xl mx-auto p-5">
        <div class="flex flex-col">
            <div class="mb-10 flex flex-col gap-y-8">
                <div class="text-center">
                    <router-link to="/" class="text-center text-sm bg-zinc-700 rounded px-4 py-2">
                        <- Go back home </router-link>
                </div>
                <div class="text-center">
                    <h1 class=" text-purple-500 text-4xl font-bold">
                        Game: {{ game?.name }}
                    </h1>
                    <h2>
                        Status: {{ game?.status || 'playing' }}
                    </h2>
                </div>

                <div v-if="game?.status && game?.status !== 'playing'" class="text-center text-2xl">
                    <div 
                        v-if="game?.status === 'draw'"
                        class="text-yellow-100 font-bold bg-yellow-500 rounded py-4 rounded"
                    >
                        Draw
                    </div>

                    <div 
                        v-else-if="game?.winner === side"
                        class="text-teal-100 font-bold bg-teal-500 rounded py-4 rounded"
                    >
                        Player win 🚀
                    </div>
                    
                    <div 
                        v-else
                        class="text-red-100 font-bold bg-red-500 rounded py-4 rounded"
                    >
                        Player loss 😭
                    </div>
                </div>
            </div>

            <div 
                class="grid grid-cols-3 gap-5"
                :class="[loading ? 'animate-pulse' : '']"
            >
                <div 
                    v-for="(value, key) in state"
                    :key="key"
                    class="bg-zinc-800 h-40 rounded text-zinc-500 flex items-center justify-center text-8xl"
                    @click="action(key)"
                >
                    <icon-times v-if="value === 1" />
                    <icon-circle v-if="value === 0" />
                </div>
            </div>
        </div>
    </div>
</template>