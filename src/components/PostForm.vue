<template>
  <div class="card p-3 mb-4">
    <h5>📝 Đăng bài mới</h5>

    <!-- Tiêu đề -->
    <input v-model="post.title" placeholder="Tiêu đề" class="form-control mb-2" />

    <!-- Nội dung -->
    <textarea v-model="post.content" placeholder="Nội dung" class="form-control mb-2" />

    <!-- Chọn ảnh từ thư mục -->
    <input type="file" @change="chonAnh" accept="image/*" class="form-control mb-2" />

    <!-- Hiển thị ảnh đã chọn -->
    <div v-if="imagePreview" class="mb-2">
      <p>Ảnh minh họa:</p>
      <img :src="imagePreview" class="img-fluid" style="max-height: 300px;" />
    </div>

    <!-- Nút đăng -->
    <button class="btn btn-success" @click="submit">Đăng bài</button>
  </div>
</template>

<script>
export default {
  name: "PostForm",
  data() {
    return {
      post: {
        title: '',
        content: '',
        image: '',     // chứa base64
      },
      imagePreview: null
    };
  },
  methods: {
    chonAnh(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        this.post.image = reader.result; // base64 lưu vào bài viết
      };
      reader.readAsDataURL(file);
    },
    submit() {
      // Kiểm tra dữ liệu nhập
      if (!this.post.title.trim()) {
        alert("⚠️ Vui lòng nhập tiêu đề.");
        return;
      }
      if (!this.post.content.trim()) {
        alert("⚠️ Vui lòng nhập nội dung.");
        return;
      }
      if (!this.post.image) {
        alert("⚠️ Vui lòng chọn ảnh minh họa.");
        return;
      }

      // Lưu bài viết
      const posts = JSON.parse(localStorage.getItem('posts') || '[]');
      this.post.id = Date.now();
      this.post.comments = [];
      posts.unshift(this.post);
      localStorage.setItem('posts', JSON.stringify(posts));

      // Reset form
      this.post = { title: '', content: '', image: '' };
      this.imagePreview = null;

      // Emit event cho cha reload
      this.$emit('post-added');
    }
  }
};
</script>
