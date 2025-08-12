<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const posts = ref([])
const dangSua = ref(null) // lưu id bài đang sửa
const formSua = ref({ title: '', content: '', image: '' })

const fetchPosts = async () => {
  const res = await axios.get('http://localhost:3000/posts')
  posts.value = res.data.reverse()
}

const deletePost = async (id) => {
  await axios.delete(`http://localhost:3000/posts/${id}`)
  fetchPosts()
}

const batDauSua = (post) => {
  dangSua.value = post.id
  formSua.value = { ...post }
}

const huySua = () => {
  dangSua.value = null
}

const luuCapNhat = async () => {
  await axios.put(`http://localhost:3000/posts/${formSua.value.id}`, formSua.value)
  dangSua.value = null
  fetchPosts()
}

const chonAnhSua = (e) => {
  const file = e.target.files[0]
  if (file) {
    formSua.value.preview = URL.createObjectURL(file) // dùng để hiển thị ảnh tạm
    formSua.value.image = `/images/${file.name}`      // lưu link ảnh giả định
  }
}

onMounted(fetchPosts)
</script>

<template>
  <div>
    <div v-for="post in posts" :key="post.id" class="card mb-3">
    
      <div class="card-body">
        <!-- Form sửa -->
        <div v-if="dangSua === post.id">
          <input v-model="formSua.title" class="form-control mb-2" />
          <textarea v-model="formSua.content" class="form-control mb-2"></textarea>
          <!-- Chọn file ảnh -->
          <input type="file" class="form-control mb-2" @change="chonAnhSua" />
          <button class="btn btn-success btn-sm me-2" @click="luuCapNhat">💾 Lưu</button>
          <button class="btn btn-secondary btn-sm me-2" @click="huySua">❌ Hủy</button>
          <router-link to="/dang-bai" class="btn btn-secondary btn-sm">🔙 Trở lại</router-link>
        </div>

        <div v-else>
          <h5 class="card-title">{{ post.title }}</h5>
          <p>{{ post.content }}</p>
          <p class="text-muted">
            Ảnh:
            <router-link :to="`/public/${post.image.replace('/images/', '')}`">
                {{ post.image }}
            </router-link>
          </p>
          <button class="btn btn-warning btn-sm me-2" @click="batDauSua(post)">✏️ Sửa</button>
          <button class="btn btn-danger btn-sm" @click="deletePost(post.id)">🗑️ Xóa</button>
        </div>
      </div>
    </div>
  </div>
</template>
