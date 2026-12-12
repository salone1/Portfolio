const noteToggle = document.getElementById('note-toggle');
const loveNote = document.getElementById('love-note');

if (noteToggle && loveNote) {
  noteToggle.addEventListener('click', () => {
    const isExpanded = noteToggle.getAttribute('aria-expanded') === 'true';
    loveNote.hidden = isExpanded;
    noteToggle.setAttribute('aria-expanded', String(!isExpanded));
    noteToggle.querySelector('span:first-child').textContent = isExpanded ? 'Open your little note' : 'Close your little note';

    if (!isExpanded) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      loveNote.scrollIntoView({ behavior, block: 'center' });
    }
  });
}

const compliment = document.getElementById('compliment');
const complimentButton = document.getElementById('compliment-button');
const compliments = [
  'You make the world around you better just by being in it.',
  'Your brilliant mind is lovely; your kind heart is even lovelier.',
  'I hope you are as proud of yourself as I am of you.',
  'You deserve the same patience and encouragement you give everyone else.',
];
let complimentIndex = 0;

if (compliment && complimentButton) {
  complimentButton.addEventListener('click', () => {
    complimentIndex = (complimentIndex + 1) % compliments.length;
    compliment.textContent = compliments[complimentIndex];
  });
}

const heart = document.querySelector('.heart-core');
if (heart && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heart.classList.add('is-pending');
  const heartObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      heart.classList.add('is-visible');
      heartObserver.unobserve(heart);
    }
  }, { threshold: 0.5 });

  heartObserver.observe(heart);
}
