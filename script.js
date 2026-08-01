const gallery = document.getElementById('gallery');
const galleryStats = document.getElementById('gallery-stats');
const filterButtons = document.querySelectorAll('.filter-btn');
const categories = ['nature', 'cities', 'animals', 'technology'];
const imageCount = 108;

const imageData = Array.from({ length: imageCount }, (_, index) => {
  const category = categories[index % categories.length];
  const title = `${category.charAt(0).toUpperCase() + category.slice(1)} ${index + 1}`;
  const seed = index + 1;

  return {
    title,
    category,
    src: `https://picsum.photos/seed/${seed}/800/600`
  };
});

function renderGallery() {
  gallery.innerHTML = '';

  imageData.forEach((image) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.category = image.category;

    card.innerHTML = `
      <img src="${image.src}" alt="${image.title}" />
      <div class="card-content">
        <h3>${image.title}</h3>
        <p>${image.category}</p>
        <button class="download-btn" data-src="${image.src}">Download</button>
      </div>
    `;

    gallery.appendChild(card);
  });

  galleryStats.textContent = `Showing ${imageData.length} images across ${categories.length} categories`;
}

function attachFilterBehavior() {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.getAttribute('data-filter');

      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      const cards = document.querySelectorAll('.card');
      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || category === selectedFilter;
        card.classList.toggle('hidden', !shouldShow);
      });
    });
  });
}

function attachDownloadBehavior() {
  gallery.addEventListener('click', async (event) => {
    const button = event.target.closest('.download-btn');
    if (!button) return;

    const imageUrl = button.getAttribute('data-src');
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `image-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(objectUrl);
  });
}

renderGallery();
attachFilterBehavior();
attachDownloadBehavior();
