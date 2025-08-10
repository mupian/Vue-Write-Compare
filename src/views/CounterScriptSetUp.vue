<script setup>
import { ref } from 'vue'

const count = ref(0)

function increment() {
  count.value++
}
</script>

<template>
  <div>
    <h2>Composition API</h2>
    <h3>Script Setup</h3>
  </div>
  <button @click="increment">{{ count }}</button>
</template>
