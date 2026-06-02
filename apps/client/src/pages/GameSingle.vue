<script setup>
import { fetcher } from '@/utils/fetcher';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute('/games/:id')

const game = ref()

async function load() {
    const gameId = route.params.id

    const response = await fetcher.get(`/api/games/${gameId}`)

    game.value = response
}

onMounted(load)

</script>
<template>
    <div class="w-dvw max-w-2xl mx-auto p-5">
        <div class="flex flex-col">
            <div class="mb-10 flex flex-col gap-y-8">
                <div class="text-center">
                    <router-link to="/" class="text-center text-sm bg-zinc-700 rounded px-4 py-2">
                        <- Go back home
                    </router-link>
                </div>
                <h1 class="text-center text-purple-500 text-4xl font-bold">
                    Game: {{ game?.name }}
                </h1>
            </div>

            <div class="grid grid-cols-3 gap-5">
                <div v-for="i in 9" class="bg-zinc-800 h-40 rounded text-center text-zinc-500 p-4"></div>
            </div>
        </div>
    </div>
</template>