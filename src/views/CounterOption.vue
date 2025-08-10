<script>
export default {
  data() {
    return {
      count: 0
    }
  },
  methods: {
    increment() {
      this.count++
    }
  }
}
</script>

<template>
  <div>
    <h2>Option API</h2>
  </div>

  <button @click="increment">{{ count }}</button>
</template>
