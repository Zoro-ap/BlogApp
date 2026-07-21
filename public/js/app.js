/**
 * ThoughtCanvas - Interactive Client Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const searchInput = document.getElementById('searchInput');
  const categoryChips = document.querySelectorAll('.chip');
  const postCards = document.querySelectorAll('.post-card');
  const visiblePostsCounter = document.getElementById('visiblePostsCounter');

  // Modal Elements
  const composeModal = document.getElementById('composeModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');

  let activeCategory = 'All';
  let searchQuery = '';

  // --------------------------------------------------------------------------
  // 1. Theme Switcher (Dark / Light Theme Persistence)
  // --------------------------------------------------------------------------
  const savedTheme = localStorage.getItem('thoughtcanvas_theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('thoughtcanvas_theme', theme);
    if (themeToggleBtn) {
      const icon = themeToggleBtn.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. Compose Modal Dialog Controls
  // --------------------------------------------------------------------------
  if (openModalBtn && composeModal) {
    openModalBtn.addEventListener('click', () => openModal());
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => closeModal());
  }

  if (cancelModalBtn) {
    cancelModalBtn.addEventListener('click', () => closeModal());
  }

  if (composeModal) {
    composeModal.addEventListener('click', (e) => {
      if (e.target === composeModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && composeModal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  function openModal() {
    if (composeModal) {
      composeModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      const titleInput = document.getElementById('postTitle');
      if (titleInput) setTimeout(() => titleInput.focus(), 150);
    }
  }

  function closeModal() {
    if (composeModal) {
      composeModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // --------------------------------------------------------------------------
  // 3. Real-Time Live Search & Category Filtering
  // --------------------------------------------------------------------------
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterPosts();
    });
  }

  categoryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      categoryChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.getAttribute('data-category') || 'All';
      filterPosts();
    });
  });

  function filterPosts() {
    let visibleCount = 0;

    postCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      const cardTitle = card.getAttribute('data-title') || '';
      const cardContent = card.getAttribute('data-content') || '';

      const matchesCategory = (activeCategory === 'All') || (cardCategory === activeCategory);
      const matchesSearch = !searchQuery || cardTitle.includes(searchQuery) || cardContent.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (visiblePostsCounter) {
      visiblePostsCounter.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'story' : 'stories'}`;
    }
  }

  // --------------------------------------------------------------------------
  // 4. Async Like Counter handling (AJAX submission)
  // --------------------------------------------------------------------------
  const likeForms = document.querySelectorAll('.like-form');

  likeForms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const actionUrl = form.getAttribute('action');
      const likeBtn = form.querySelector('.like-btn');
      const likeCountSpan = form.querySelector('.like-count');

      if (!actionUrl || !likeBtn) return;

      try {
        const response = await fetch(actionUrl, {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          if (data && data.likes !== undefined) {
            if (likeCountSpan) likeCountSpan.textContent = data.likes;
            likeBtn.classList.add('liked');
            const heartIcon = likeBtn.querySelector('i');
            if (heartIcon) {
              heartIcon.className = 'fa-solid fa-heart';
            }
          }
        } else {
          // Fallback submit form if non-JSON response
          form.submit();
        }
      } catch (err) {
        // Fallback standard submit
        form.submit();
      }
    });
  });
});
