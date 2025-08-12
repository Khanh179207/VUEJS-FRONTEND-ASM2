<template>
  <div class="container mt-5">
    <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
    <!-- Header -->
      <header class="text-center py-4" style="background-color: rgb(78, 150, 110);">
        <img :src="logoUrl" alt="Logo lớn" class="img-fluid" style="max-height: 120px;">
      </header>
      <!-- Navigation -->
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">Trang chi tiết Lamborghini</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#navbarNav" aria-controls="navbarNav"
            aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <router-link class="nav-link" to="/">
                  <i class="bi bi-house-door-fill me-1"></i> Trang chủ
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

<img src="@/assets/images/slide1.jpg" 
  alt="Lamborghini" 
  class="w-100" 
  style="display:block; max-width:100%; height:auto;" />

      <div class="container mt-4">
        <div class="row">
          <!-- Cột bên trái: Nội dung -->
          <div class="col-md-4">
            <div class="black-box">
              <p>
              <strong>Lamborghini Aventador</strong> là kiệt tác siêu xe mang trong mình 
              sức mạnh thuần khiết của động cơ <em>V12 6.5L</em>, cho công suất lên đến 
              <strong>730 mã lực</strong>. Thiết kế góc cạnh đầy táo bạo kết hợp với 
              khí động học tối ưu giúp Aventador không chỉ nổi bật trên phố 
              mà còn chinh phục mọi đường đua...
              </p>
            </div>
          </div>

          <!-- Cột bên phải: Bình luận -->
          <div class="col-md-8">
            <h4>Bình luận</h4>
            <input v-model="noiDungBinhLuan" 
                  placeholder="Nhập bình luận..." 
                  class="form-control mb-2" />
            <button @click="themBinhLuan" class="btn btn-primary w-100">Gửi bình luận</button>

            <div class="mt-3" v-for="(cmt, index) in binhLuan" :key="index">
              <strong>{{ tenNguoiDung }}</strong>: {{ cmt }}
            </div>
          </div>
        </div>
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

<script setup>
import { ref } from 'vue'
import logoUrl from '@/assets/images/image_flora.png'

// Đặt tên component (nếu cần cho devtools)
defineOptions({
  name: 'TrangChinh'
})


</script>

<style scoped>
.black-box {
  background-color: rgba(0, 0, 0, 1);
  color: white;
  padding: 15px;
  width: 300px;
  height: 300px;
  border-radius: 30px;

  /* Viền mờ bóng đổ */
  box-shadow: 8px 8px 20px rgba(0, 0, 0, 1);

  /* Căn giữa nội dung */
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
</style>
