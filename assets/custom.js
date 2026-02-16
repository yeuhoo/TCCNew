document.addEventListener('DOMContentLoaded', function() {
  // Map of swatch names to background URLs
  const swatchBackgrounds = {
    "Blue": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/blue.png?v=1752162927",
    "Beige": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/beige.png?v=1752168788",
    "Black": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/black.png?v=1752162927",
    "Bronze": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/bronze.png?v=1752162926",
    "Brown": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/brown.png?v=1752162936",
    "Clear": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/clear.png?v=1752162936",
    "Gold": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/gold.png?v=1752162936",
    "Gray": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/gray.png?v=1752162936",
    "Green": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/green.png?v=1752162936",
    "Multicolor": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/multicolor.png?v=1752162936",
    "Pink": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/pink.png?v=1752162936",
    "Purple": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/purple.png?v=1752162936",
    "Red": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/red_palette.png?v=1752169247",
    "Rose gold": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/rosegold.png?v=1752162936",
    "Silver": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/silver.png?v=1752169130",
    "White": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/white.png?v=1752169173",
    "Yellow": "https://cdn.shopify.com/s/files/1/0723/0839/2168/files/yellow.png?v=1752169173",
    // add more: "Green": "url", etc.
  };

  function applySwatchBackgrounds() {
    document.querySelectorAll('.color-swatch__item.custom-color-swatch__item').forEach(swatch => {
      const tooltip = swatch.getAttribute('data-tooltip');
      const bgUrl = swatchBackgrounds[tooltip];

      if (bgUrl && !swatch.classList.contains('custom-swatch__palette')) {
        swatch.style.background = `url("${bgUrl}") no-repeat`;
        swatch.classList.add('custom-swatch__palette');
        // console.log('Applied custom palette to:', tooltip);
      }
    });
  }

  // Run every 100 ms
  setInterval(applySwatchBackgrounds, 100);
});









// document.addEventListener('DOMContentLoaded', function() {
//   setInterval(function() {
//     document.querySelectorAll('.block-swatch.is-disabled').forEach(el => el.remove());
//   }, 100); // runs every 1 second
// });