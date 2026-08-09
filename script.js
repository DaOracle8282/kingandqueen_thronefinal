function setupDetailToggles() {
  const toggleButtons = document.querySelectorAll('.toggle-meaning');

  for (let i = 0; i < toggleButtons.length; i++) {
    toggleButtons[i].addEventListener('click', function () {
      const card = this.closest('.song-card, .booking-card');
      const detailBox = card.querySelector('.song-meaning');

      if (detailBox.hidden) {
        detailBox.hidden = false;
        this.textContent = this.classList.contains('booking-helper') ? 'Hide next steps' : 'Hide details';
      } else {
        detailBox.hidden = true;
        this.textContent = this.classList.contains('booking-helper') ? 'What happens next?' : 'View details';
      }
    });
  }
}

function updateVisibleInventory(event) {
  if (event) {
    event.preventDefault();
  }

  const filterSelect = document.querySelector('#inventory-filter');
  const rentalCards = document.querySelectorAll('.song-card');
  const selectedCategory = filterSelect.value.toLowerCase();

  for (let i = 0; i < rentalCards.length; i++) {
    const card = rentalCards[i];
    const category = card.dataset.category.toLowerCase();

    if (selectedCategory === 'all' || category === selectedCategory) {
      card.parentElement.style.display = '';
    } else {
      card.parentElement.style.display = 'none';
    }
  }
}

function setupBookingForm() {
  const bookingForm = document.querySelector('#booking-form');
  const confirmationBox = document.querySelector('.form-confirmation');

  if (!bookingForm) {
    return;
  }

  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();
    confirmationBox.hidden = false;
    bookingForm.reset();
  });
}

function setupThemeToggle() {
  const toggleButton = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  root.setAttribute('data-theme', currentTheme);

  if (!toggleButton) {
    return;
  }

  toggleButton.addEventListener('click', function () {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
    toggleButton.setAttribute('aria-label', currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    toggleButton.innerHTML = currentTheme === 'dark' ? '<span aria-hidden="true">☀</span>' : '<span aria-hidden="true">◐</span>';
  });
}

setupDetailToggles();
setupBookingForm();
setupThemeToggle();

const inventoryForm = document.querySelector('#inventory-form');
if (inventoryForm) {
  inventoryForm.addEventListener('submit', updateVisibleInventory);
}