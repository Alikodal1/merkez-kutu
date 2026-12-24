/* === ANA SAYFA HERO SLIDER ===
   Makine görsellerini (.hero-slide) ok butonlarıyla ve 4 saniyede bir
   otomatik olarak değiştirir. Slider olmayan sayfalarda hiçbir şey yapmaz. */
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".hero-slide");
  const prevBtn = document.querySelector(".prev-arrow");
  const nextBtn = document.querySelector(".next-arrow");

  let currentIndex = 0;
  let slideInterval; // Otomatik geçiş zamanlayıcısı

  /* Seçilen slaytı gösterir, diğerlerini gizler */
  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }

  /* Bir sonraki slayta geçer (sondan başa döner) */
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  /* Bir önceki slayta geçer (baştan sona döner) */
  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }

  if (slides.length > 0) {
    // 1. Ok butonlarına tıklama olayları
    if (nextBtn && prevBtn) {
      nextBtn.addEventListener("click", function () {
        nextSlide();
        resetTimer(); // Kullanıcı tıkladığında sayacı sıfırlar, ani atlamayı önler
      });

      prevBtn.addEventListener("click", function () {
        prevSlide();
        resetTimer();
      });
    }

    // 2. Otomatik Geçiş Başlatma (Her 4 saniyede bir - süreyi 4000 yazan yerden değiştirebilirsin)
    function startTimer() {
      slideInterval = setInterval(nextSlide, 4000);
    }

    function resetTimer() {
      clearInterval(slideInterval);
      startTimer();
    }

    startTimer(); // Otomatik döngüyü çalıştır
  }
});







/* === ESKİ SLIDER + MOBİL MENÜ ===
   Üstteki slider kısmı .slides / .slide / .next / .prev sınıflarını arar;
   bu sınıflar şu an hiçbir sayfada yok, o yüzden çalışmaz.
   Alttaki hamburger menü kısmı bütün sayfalarda kullanılıyor. */
document.addEventListener("DOMContentLoaded", () => {
  /* ── Makine slider (sadece slider olan sayfada çalışır) ── */
  const slides = document.querySelector(".slides");
  const items = document.querySelectorAll(".slide");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  let index = 0;

  /* Slayt şeridini kaydırır */
  function update() {
    if (slides) {
      slides.style.transform = `translateX(-${index * 100}vw)`;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index++;
      if (index >= items.length) index = 0;
      update();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index--;
      if (index < 0) index = items.length - 1;
      update();
    });
  }




  /* ── Hamburger menü (sadece nav'ı olan sayfada çalışır) ── */
  const menuToggle = document.getElementById("menu-btn");
  const navLinks = document.querySelector("#nav-menu");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});

/* === ÜRETİM SAYFASI: VİDEO OYNATMA VE KATEGORİ FİLTRESİ ===
   (Aşağıdaki eski dosya adı başlığı bu bölümü anlatıyor.) */
/* ============================================================
   baski-hizmetleri.js
   Merkez Kutu – Baskı Hizmetleri Sayfası
   ============================================================ */

/* ── Video oynatma / durdurma ── */
function togglePlay(thumb) {
  const video = thumb.querySelector('video');

  if (thumb.classList.contains('playing')) {
    video.pause();
    thumb.classList.remove('playing');
  } else {
    /* Diğer tüm videoları durdur */
    document.querySelectorAll('.video-thumb.playing').forEach(function (t) {
      t.querySelector('video').pause();
      t.classList.remove('playing');
    });

    video.play().catch(function () { });
    thumb.classList.add('playing');
  }
}

/* Video bitince play overlay geri gelsin */
document.querySelectorAll('video').forEach(function (v) {
  v.addEventListener('ended', function () {
    v.closest('.video-thumb').classList.remove('playing');
  });
});

/* ── Kategori filtreleme ── */
var filterBtns = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.video-card');
var counter = document.getElementById('visible-count');
var noResults = document.getElementById('no-results');

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {

    /* Aktif butonu güncelle */
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');

    var filter = btn.dataset.filter;
    var visible = 0;

    /* Kartları göster / gizle */
    cards.forEach(function (card) {
      var show = filter === 'all' || card.dataset.cat === filter;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    /* Sayacı ve "sonuç yok" mesajını güncelle */
    counter.textContent = visible;
    noResults.style.display = visible === 0 ? 'block' : 'none';
  });
});
