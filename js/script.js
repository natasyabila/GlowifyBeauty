$(document).ready(function() {
  // Scroll ke bagian produk saat klik tombol explore
  $("#exploreBtn").click(function() {
    $("html, body").animate({ scrollTop: $(".products").offset().top }, 800);
  });

  // Animasi slide untuk testimoni
  const quotes = [
    "“Produk Glowify benar-benar bikin kulitku glowing tanpa iritasi!” – Dewi",
    "“Lipstiknya tahan lama banget, warnanya juga elegan 💄” – Citra",
    "“Aroma parfumnya soft banget dan tahan lama ❤️” – Maya"
  ];
  let i = 0;
  setInterval(() => {
    $(".quote").fadeOut(500, function() {
      $(this).text(quotes[i = (i + 1) % quotes.length]).fadeIn(500);
    });
  }, 3000);
});
