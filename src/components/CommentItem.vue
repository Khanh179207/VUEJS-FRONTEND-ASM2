<template>
  <div class="border-bottom pb-2 mb-2">
    <strong>{{ comment.user }}</strong>
    <span class="text-muted">- {{ comment.time }}</span>
    <p>{{ comment.content }}</p>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
defineProps({ comment: Object })
</script>
