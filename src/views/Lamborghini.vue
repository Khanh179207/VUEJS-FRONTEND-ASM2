<!-- src/views/Lamborghini.vue -->
<template>
  <div class="container py-5">
    <!-- Header -->
      <header class="text-center py-4" style="background-color: rgb(78, 150, 110);">
        <img :src="logoUrl" alt="Logo lớn" class="img-fluid" style="max-height: 120px;">
      </header>

    <h2 class="text-center text-warning">🚗 Xe Lamborghini</h2>
    <p class="text-center">Đây là trang hiển thị thông tin về các dòng xe Lamborghini.</p>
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
</template>

<script setup>
// Nếu cần thêm logic JS, bạn thêm ở đây
import logoUrl from '@/assets/images/image_flora.png'
</script>
