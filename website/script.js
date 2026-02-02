const timelineEntries = [
  {
    year: '2019',
    highlight:
      'Launched the first "Nipped Studios" pop-up to co-design adaptive couture with 12 survivors.',
  },
  {
    year: '2020',
    highlight:
      'Partnered with Detroit Mercy Hospital to open an equity fund for reconstructive care.',
  },
  {
    year: '2021',
    highlight:
      'Introduced the Patchwork Grant to cover out-of-pocket recovery costs for low-income clients.',
  },
  {
    year: '2022',
    highlight:
      'Raised $1.2M during the "Screwed Together" tour, powering residencies in four cities.',
  },
  {
    year: '2023',
    highlight:
      'Published the Justice &amp; Joy policy playbook adopted by six hospital networks.',
  },
];

const timeline = document.getElementById('timeline');

timelineEntries.forEach((entry) => {
  const node = document.createElement('article');
  node.className = 'timeline__item';
  node.innerHTML = `<h3>${entry.year}</h3><p>${entry.highlight}</p>`;
  timeline.appendChild(node);
});

const donationButtons = document.querySelectorAll('.donation-options button');
const amountInput = document.getElementById('amount');

donationButtons.forEach((button) => {
  button.addEventListener('click', () => {
    donationButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    amountInput.value = Number(button.dataset.amount);
  });
});

const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const donationForm = document.querySelector('.donation-form');
donationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = Number(amountInput.value || 0);
  if (!value || value < 5) {
    alert('Please enter an amount of at least $5.');
    return;
  }

  alert(`Thank you for fueling the NTS movement with $${value.toFixed(2)}!`);
  donationButtons.forEach((btn) => btn.classList.remove('active'));
  amountInput.value = '';
});

const newsletterForm = document.querySelector('.newsletter__form');
newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = newsletterForm.querySelector('input');
  alert(`Welcome to the Nipped Dispatch, ${input.value}!`);
  input.value = '';
});
