<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const form = ref({ title: '', content: '', image: '' })

const chonAnh = (e) => {
  const file = e.target.files[0];
  if (file) {
    form.value.preview = URL.createObjectURL(file);
    // Thay đổi dòng này: thêm tiền tố /images/
    form.value.image = `/images/${file.name}`; // <-- SỬA TẠI ĐÂY
  }
}


const dangBai = async () => {
  try {
    await axios.post('http://localhost:3000/posts', {
      title: form.value.title,
      content: form.value.content,
      image: form.value.image // Sẽ lưu /images/ten_file.ext vào db.json
    })
    router.push('/posts')
  } catch (err) {
    console.error('Lỗi khi đăng bài:', err)
  }
}
</script>

<template>
  <div class="container mt-5">
    <h2>Đăng bài mới</h2>
    <input v-model="form.title" placeholder="Tiêu đề" class="form-control mb-2" />
    <textarea v-model="form.content" placeholder="Nội dung" class="form-control mb-2"></textarea>
    <input type="file" @change="chonAnh" class="form-control mb-2" />
        <!-- ✅ Hiển thị ảnh xem trước -->
    <div v-if="form.preview" class="text-center my-3">
      <img :src="form.preview" class="img-thumbnail" style="max-height: 200px;" />
    </div>
    <button class="btn btn-primary w-100" @click="dangBai">Đăng bài</button>
  </div>
</template>
