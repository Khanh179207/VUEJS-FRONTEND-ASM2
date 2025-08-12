<template>
  <div class="container">
    <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
      <!-- Header -->
      <header class="text-center py-4" style="background-color: rgb(78, 150, 110);">
        <img :src="logoUrl" alt="Logo lớn" class="img-fluid" style="max-height: 120px;">
      </header>

      <!-- Navigation -->
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">Trang Chính</a>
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
              <li class="nav-item">
                <router-link class="nav-link" to="/dang-nhap">
                  <i class="bi bi-box-arrow-in-right me-1"></i> Đăng nhập
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" to="/dang-ki">
                  <i class="bi bi-pencil-square me-1"></i> Đăng ký
                </router-link>
              </li>
              <li class="nav-item">
                <router-link class="nav-link" to="/dang-bai">
                  <i class="bi bi-plus-square me-1"></i> Đăng bài
                </router-link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
<div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
    <div class="carousel-indicators">
      <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active"></button>
      <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
      <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
    </div>

    <div class="carousel-inner">
      <div class="carousel-item active">
        <img
          :src="slide1"
          class="d-block w-100"
          alt="Lamborghini"
          @click="handleClick('1')"
          style="cursor:pointer"
        />
      </div>
      <div class="carousel-item">
        <img
          :src="slide2"
          class="d-block w-100"
          alt="Ferrari"
          @click="handleClick('2')"
          style="cursor:pointer"
        />
      </div>
      <div class="carousel-item">
        <img
          :src="slide3"
          class="d-block w-100"
          alt="Bugatti"
          @click="handleClick('3')"
          style="cursor:pointer"
        />
      </div>
    </div>

    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
      <span class="carousel-control-prev-icon"></span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
      <span class="carousel-control-next-icon"></span>
    </button>
  </div>

      <!-- Main Section -->
      <section class="row g-0">
        <!-- Sidebar -->
        <aside class="sidebar p-3 text-white">
          <div class="section">
            <h6 class="section-title"><i class="bi bi-wrench-adjustable-circle me-2"></i>Danh mục xe</h6>
            <ul class="menu-list">
              <li><router-link to="/hang/lamborghini"><i class="bi bi-lightning-charge"></i> Lamborghini</router-link></li>
              <li><router-link to="/hang/ferrari"><i class="bi bi-emoji-smile"></i> Ferrari</router-link></li>
              <li><router-link to="/hang/bugatti"><i class="bi bi-speedometer2"></i> Bugatti</router-link></li>
              <li><router-link to="/hang/mclaren"><i class="bi bi-flag-fill"></i> McLaren</router-link></li>
            </ul>
          </div>

          <div class="section mt-4">
            <h6 class="section-title"><i class="bi bi-funnel me-2"></i>Bộ lọc</h6>
            <ul class="filter-list">
              <li><span>Giá:</span><span>> $1M</span></li>
              <li><span>Tốc độ:</span><span>> 350 km/h</span></li>
              <li><span>Động cơ:</span><span>V12</span></li>
            </ul>
          </div>
        </aside>
        <br>
        <br>
          <!-- Dòng chữ Tìm hiểu thêm (chiếm full hàng, nằm giữa aside và article) -->
          <!-- Dòng chữ "Tìm hiểu thêm" đặt giữa aside và article -->
          <div class="col-sm-12 px-4 my-3">
            <h5 style="font-family: 'Playfair Display', serif; font-size: 2rem; color: #2c1e3a;">
              Tìm hiểu thêm
            </h5>
          </div>

        <!-- Nội dung chính -->
        <article class="col-12">
          <div class="row g-4">
            <!-- Card quảng bá 1 -->
            <div class="col-8">
              <div class="promo-card position-relative text-white overflow-hidden rounded-3 shadow">
                <img src="@/assets/images/promo7.png" class="w-100 promo-img" alt="Promo 1">
                <div class="promo-overlay p-4">
                  <h4 class="fw-bold">Thông tin khuyến mại mới nhất</h4>
                  <p class="mb-3">Tìm hiểu chương trình khuyến mại từ các hãng siêu xe cùng hệ thống phân phối.</p>
                  <button class="btn btn-primary btn-sm">Tìm hiểu thêm</button>
                </div>
              </div>
            </div>

            <!-- Card quảng bá 2 -->
            <div class="col-4">
              <div class="promo-card position-relative text-white overflow-hidden rounded-3 shadow">
                <img src="@/assets/images/promo2.png" class="w-100 promo-img" alt="Promo 2">
                <div class="promo-overlay p-4">
                  <h4 class="fw-bold">Khám phá siêu xe điện</h4>
                  <p class="mb-3">Trải nghiệm công nghệ và hiệu suất của tương lai.</p>
                  <button class="btn btn-primary btn-sm me-2">Tìm hiểu thêm</button>
                  <button class="btn btn-outline-light btn-sm">Xem xe có sẵn</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Hàng 2: 3 Card quảng bá nhỏ -->
          <div class="row mt-4">
            <div class="col-md-4">
              <div class="promo-card shadow rounded-3 overflow-hidden">
                <img src="@/assets/images/promo3.png" class="w-100 promo-img" alt="Promo 3">
                <div class="bg-dark text-white p-3">
                  <h5 class="fw-bold">Ưu đãi đặc biệt</h5>
                  <p class="mb-2">Tặng gói bảo dưỡng 1 năm cho xe mới.</p>
                  <button class="btn btn-sm btn-outline-light">Tìm hiểu thêm</button>
                </div>
              </div>
            </div>

            <div class="col-md-4">
              <div class="promo-card shadow rounded-3 overflow-hidden">
                <img src="@/assets/images/promo4.png" class="w-100 promo-img" alt="Promo 4">
                <div class="bg-dark text-white p-3">
                  <h5 class="fw-bold">Siêu xe mới về</h5>
                  <p class="mb-2">Khám phá dòng xe Ferrari SF90 2025.</p>
                  <button class="btn btn-sm btn-outline-light">Tìm hiểu thêm</button>
                </div>
              </div>
            </div>

            <div class="col-md-4">
              <div class="promo-card shadow rounded-3 overflow-hidden">
                <img src="@/assets/images/promo5.png" class="w-100 promo-img" alt="Promo 5">
                <div class="bg-dark text-white p-3">
                  <h5 class="fw-bold">Ưu đãi tài chính</h5>
                  <p class="mb-2">Trả góp 0% cho 12 tháng đầu tiên.</p>
                  <button class="btn btn-sm btn-outline-light">Tìm hiểu thêm</button>
                </div>
              </div>
            </div>
          </div>
        </article>

      </section>

      <div class="col-sm-12 px-4 my-3">
        <h5 style="font-family: 'Playfair Display', serif; font-size: 2rem; color: #2c1e3a;">
          Dịch vụ
        </h5>

        <ul class="list-unstyled">
          <li style="display: flex; flex-direction: column; gap: 10px;">
            <img :src="BaoDuong" alt="Bảo dưỡng" style="width:450px; height:300px;" />
            <div>
              <strong>Bảo dưỡng định kỳ</strong><br>
              Đảm bảo xe của bạn luôn vận hành ổn với các gói bảo dưỡng.
            </div>
          </li>
          <li style="display: flex; flex-direction: column; gap: 10px;">
            <img :src="BaoDuong1" alt="Bảo dưỡng 1" style="width:450px; height:300px;" />
            <div>
              <strong>Sửa chữa nhanh</strong><br>
              Dịch vụ sửa chữa nhanh chóng, khắc phục mọi sự cố kỹ thuật.
            </div>
          </li>
          <li style="display: flex; flex-direction: column; gap: 10px;">
            <img :src="BaoDuong2" alt="Bảo dưỡng 2" style="width:450px; height:300px;" />
            <div>
              <strong>Thay dầu, thay lốp</strong><br>
              Thay dầu và lốp xe chất lượng, đảm bảo an toàn trên mọi hành trình.
            </div>
          </li>
          <li style="display: flex; flex-direction: column; gap: 10px;">
            <img :src="BaoDuong3" alt="Bảo dưỡng 3" style="width:450px; height:300px;" />
            <div>
              <strong>Dịch vụ rửa xe</strong><br>
              Rửa xe sạch sẽ, nhanh gọn, làm mới ngoại thất.
            </div>
          </li>
        </ul>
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
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
// Nếu cần thêm logic JS, bạn thêm ở đây
import logoUrl from '@/assets/images/image_flora.png'
import slide1 from '@/assets/images/slide1.jpg'
import slide2 from '@/assets/images/slide2.jpg'
import slide3 from '@/assets/images/slide3.jpg'
import BaoDuong from '@/assets/images/BaoDuong.png'
import BaoDuong1 from '@/assets/images/BaoDuong1.png'
import BaoDuong2 from '@/assets/images/BaoDuong2.png'
import BaoDuong3 from '@/assets/images/BaoDuong3.png'
function handleClick(id) {
  const isLogin = localStorage.getItem('isLogin') === 'true'
  if (isLogin) {
    // Chuyển trang chi tiết theo id
    router.push({ name: 'ChiTiet', params: { id } })
  } else {
    alert('Vui lòng đăng ký hoặc đăng nhập để truy cập trang này.')
  }
}
</script>

<style scoped>
  /* Tuỳ chỉnh thêm CSS nếu cần */
  .carousel-img {
    max-height: 400px; /* Giới hạn chiều cao */
    object-fit: cover; /* Cắt ảnh nếu vượt */
  }
  .navbar {
    margin-bottom: 0;
  }

  .carousel {
    margin-top: 0;
  }
  .custom-width {
    max-width: 800px;
    margin: 0 auto;
  }
  .sidebar {
    background-color: #1f1f1f;
    min-height: 100%;
  }

  .section-title {
    font-weight: bold;
    font-size: 15px;
    border-bottom: 1px solid #444;
    padding-bottom: 6px;
    margin-bottom: 12px;
  }

  .menu-list,
  .filter-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .menu-list li a {
    color: #ddd;
    text-decoration: none;
    display: flex;
    align-items: center;  
    padding: 5px 0;
    transition: 0.2s;
  }

  .menu-list li a:hover {
    color: #fff;
    transform: translateX(4px);
  }

  .filter-list li {
    display: flex;
    justify-content: space-between;
    padding: 6px 0;
    font-size: 14px;
    color: #ccc;
  }
    .promo-card {
    height: 100%; /* để thẻ promo chiếm full chiều cao */
  }

  .promo-img {
    height: 550px; /* hoặc 300px tùy bạn */
    object-fit: cover; /* đảm bảo ảnh không méo, cắt đều */
    width: 100%;
    display: block;
    transition: transform 0.4s ease;
  }

  .promo-img:hover {
    transform: scale(1.05); /* Zoom lên 5% */
  }

  .promo-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    background: rgba(0, 0, 0, 0.6); /* nền đen mờ */
    padding: 1rem;
  }

  footer a:hover {
    color: #ffcc00;
    transition: 0.2s;
}
</style>
