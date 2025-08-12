<template>
  <div class="card-body">
    
    <p class="text-muted">Người đăng: {{ post.user }}</p>
    <h5>{{ post.title }}</h5>
    <p>{{ post.content }}</p>
    <img v-if="post.image" :src="post.image" class="img-fluid" style="max-height: 300px;" />

    <div v-if="post.user === currentUser.name" class="mt-2">
      <button class="btn btn-sm btn-warning me-2" @click="edit">Chỉnh sửa</button>
      <button class="btn btn-sm btn-danger" @click="remove">Xóa</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
const props = defineProps(['post', 'currentUser'])
const emit = defineEmits(['post-updated', 'post-deleted'])

const edit = () => {
  const newTitle = prompt('Sửa tiêu đề:', props.post.title)
  if (newTitle !== null) {
    props.post.title = newTitle
    const posts = JSON.parse(localStorage.getItem('posts') || '[]')
    const idx = posts.findIndex(p => p.id === props.post.id)
    posts[idx] = props.post
    localStorage.setItem('posts', JSON.stringify(posts))
    emit('post-updated')
  }
}

const remove = () => {
  if (confirm('Bạn có chắc muốn xóa bài viết này không?')) {
    const posts = JSON.parse(localStorage.getItem('posts') || '[]')
    const newPosts = posts.filter(p => p.id !== props.post.id)
    localStorage.setItem('posts', JSON.stringify(newPosts))
    emit('post-deleted')
  }
}
</script>
