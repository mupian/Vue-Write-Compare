<script>
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)

    function increment() {
      count.value++
    }

    return { count, increment }
  }
}
</script>

<template>
  <h2>Composition API</h2>
  <h3>Setup関数</h3>
  <button @click="increment">{{ count }}</button>
</template>
