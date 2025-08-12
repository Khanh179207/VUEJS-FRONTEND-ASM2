<template>
  <div class="container mt-5">
    <!-- Header -->
      <header class="text-center py-4" style="background-color: rgb(78, 150, 110);">
        <img :src="logoUrl" alt="Logo lớn" class="img-fluid" style="max-height: 120px;">
      </header>

    
    <!-- Bọc form + ảnh nền -->
    <div class="background-wrapper my-5">

      <!-- Ảnh nền độc lập -->
      <div class="background-image"></div>
      
      <!-- Form đăng ký -->
      <div class="card form-card ">
        <h2 class="text-center mb-4">Đăng ký tài khoản</h2>
        <form @submit.prevent="dangKy">
          <div class="mb-3">
            <label for="ten" class="form-label text-start d-block">Họ và tên</label>
            <input type="text" v-model="form.ten" class="form-control" placeholder="Nhập họ tên" required>
          </div>

          <div class="mb-3">
            <label for="email" class="form-label text-start d-block">Email</label>
            <input type="email" v-model="form.email" class="form-control" placeholder="Nhập email" required>
          </div>

          <div class="mb-3">
            <label for="matkhau" class="form-label text-start d-block">Mật khẩu</label>
            <input type="password" v-model="form.matkhau" class="form-control" placeholder="Nhập mật khẩu" required>
          </div>

          <div class="mb-3">
            <label for="xacnhan" class="form-label text-start d-block">Xác nhận mật khẩu</label>
            <input type="password" v-model="form.xacnhan" class="form-control" placeholder="Xác nhận lại mật khẩu" required>
          </div>

          <button type="submit" class="btn btn-success w-100">Đăng ký</button>

          <div v-if="thongbao" class="alert alert-success mt-3 text-center">
            {{ thongbao }}
          </div>
        </form>
        
      </div>
    </div>


    <!-- Footer -->
      <footer class="bg-dark text-white pt-5 pb-4 mt-5">
        <div class="container">
          <div class="row">

            <!-- Cột 1: Dòng xe -->
            <div class="col-md-3">
              <h6 class="fw-bold mb-3">Dòng xe</h6>
              <ul class="list-unstyled small">
                <li><a href="#" class="text-white text-decoration-none">Bugatti</a></li>
                <li><a href="#" class="text-white text-decoration-none">Lamborghini</a></li>
                <li><a href="#" class="text-white text-decoration-none">Ferrari</a></li>
                <li><a href="#" class="text-white text-decoration-none">Mercedes EQ</a></li>
              </ul>
            </div>

            <!-- Cột 2: Mua xe -->
            <div class="col-md-3">
              <h6 class="fw-bold mb-3">Mua xe</h6>
              <ul class="list-unstyled small">
                <li><a href="#" class="text-white text-decoration-none">Xe mới</a></li>
                <li><a href="#" class="text-white text-decoration-none">Xe đã qua sử dụng</a></li>
                <li><a href="#" class="text-white text-decoration-none">Đăng ký lái thử</a></li>
              </ul>
            </div>

            <!-- Cột 3: Ưu đãi -->
            <div class="col-md-3">
              <h6 class="fw-bold mb-3">Ưu đãi</h6>
              <ul class="list-unstyled small">
                <li><a href="#" class="text-white text-decoration-none">Khuyến mãi tháng 8</a></li>
                <li><a href="#" class="text-white text-decoration-none">Ưu đãi bảo hiểm</a></li>
                <li><a href="#" class="text-white text-decoration-none">Hỗ trợ tài chính</a></li>
              </ul>
            </div>

            <!-- Cột 4: Dịch vụ & Mạng xã hội -->
            <div class="col-md-3">
              <h6 class="fw-bold mb-3">Dịch vụ</h6>
              <ul class="list-unstyled small mb-3">
                <li><a href="#" class="text-white text-decoration-none">Bảo hành</a></li>
                <li><a href="#" class="text-white text-decoration-none">Bảo dưỡng</a></li>
                <li><a href="#" class="text-white text-decoration-none">Hỗ trợ 24/7</a></li>
              </ul>
              
            </div>

          </div>

          <!-- Dòng cuối -->
          <div class="text-center mt-4 border-top pt-3 small">
            © 2025 Flora. All rights reserved.
            <div class="d-flex gap-3 justify-content-center">
                <a href="#" class="text-white fs-5"><i class="bi bi-facebook"></i></a>
                <a href="#" class="text-white fs-5"><i class="bi bi-youtube"></i></a>
                <a href="#" class="text-white fs-5"><i class="bi bi-instagram"></i></a>
              </div>
          </div>
        </div>
      </footer>
  </div>
</template>

<style scoped>
.background-wrapper {
  position: relative;
  padding: 100px 20px;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Ảnh nền riêng, nằm sau form */
.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('@/assets/images/promo1.png') center/cover no-repeat;
  z-index: 0;
  transition: transform 0.4s ease;
}

/* Zoom nhẹ khi hover */
.background-wrapper:hover .background-image {
  transform: scale(1.05);
}

/* Giữ nguyên form vuông đẹp */
.form-card {
  max-width: 500px;
  width: 100%;
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

/* Nút submit */
button[type="submit"] {
  font-weight: bold;
}
</style>


<script setup>
import { ref } from 'vue'
import logoUrl from '@/assets/images/image_flora.png'

const thongbao = ref('')
const form = ref({
  ten: '',
  email: '',
  matkhau: '',
  xacnhan: ''
})

const dangKy = () => {
  if (form.value.matkhau !== form.value.xacnhan) {
    thongbao.value = "❌ Mật khẩu xác nhận không khớp!";
    return;
  }

  const user = {
    ten: form.value.ten,
    email: form.value.email,
    matkhau: form.value.matkhau
  }
  localStorage.setItem('user', JSON.stringify(user))
  thongbao.value = "✅ Đăng ký thành công!";

  setTimeout(() => {
    window.location.href = '/dang-nhap'  // hoặc dùng useRouter() nếu muốn giữ SPA
  }, 1500)

  form.value = { ten: '', email: '', matkhau: '', xacnhan: '' }
}
</script>

