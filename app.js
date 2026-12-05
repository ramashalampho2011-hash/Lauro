const categories = [...document.querySelectorAll('.category')];
const cards = [...document.querySelectorAll('.destination-card')];
const searchInput = document.querySelector('#search-input');
const emptyState = document.querySelector('#empty-state');
let activeCategory = 'all';

function updateCards() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  cards.forEach((card) => {
    const categoryMatch = activeCategory === 'all' || card.dataset.category.split(' ').includes(activeCategory);
    const searchMatch = !query || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
    card.hidden = !(categoryMatch && searchMatch);
    if (!card.hidden) visibleCount++;
  });
  emptyState.hidden = visibleCount > 0;
}

categories.forEach((button) => {
  button.addEventListener('click', () => {
    categories.forEach((item) => item.classList.toggle('active', item === button));
    activeCategory = button.dataset.category;
    updateCards();
  });
});

document.querySelector('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  updateCards();
  document.querySelector('#explore').scrollIntoView({ behavior: 'smooth' });
});
searchInput.addEventListener('input', updateCards);

document.querySelectorAll('.favorite').forEach((button) => {
  button.addEventListener('click', () => {
    const saved = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(saved));
    button.textContent = saved ? '♥' : '♡';
  });
});

document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#email-input');
  const message = document.querySelector('#form-message');
  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }
  message.textContent = 'You’re on the list. Happy daydreaming!';
  email.value = '';
});
