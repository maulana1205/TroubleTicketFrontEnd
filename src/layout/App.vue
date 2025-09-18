<script setup>
import navbar from '@/components/app/Navbar.vue'
</script>

<template>
    <div class="bg-gray-50">
        <navbar/>

        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <router-view></router-view>
        </main>
    </div>
</template>