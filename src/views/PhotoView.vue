<template>
  <div class="container text-center mt-5">
    <h2>Xem ảnh</h2>
    <div v-if="filename">
      <img :src="`/images/${filename}`" alt="Ảnh" class="img-fluid" style="max-height: 500px;" />
    </div>
    <div v-else>

      <p>filename: {{ filename }}</p>
      <p>Không tìm thấy ảnh</p>
      
    </div>
    <br />
    <button @click="$router.back()" class="btn btn-secondary">🔙 Quay lại</button>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const filename = route.params.filename  
</script>
