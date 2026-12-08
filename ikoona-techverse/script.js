const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
const toggleCourses = document.getElementById('toggleCourses');
const extraCourses = document.getElementById('extraCourses');
toggleCourses?.addEventListener('click', () => {
  const show = extraCourses.hidden;
  extraCourses.hidden = !show;
  toggleCourses.innerHTML = show ? 'Show fewer courses <span>−</span>' : 'View all 10 courses <span>＋</span>';
});

document.querySelectorAll('[data-interest]').forEach(link => link.addEventListener('click', () => {
  const interest = document.getElementById('interest');
  if (interest) interest.value = link.dataset.interest;
}));

const form = document.getElementById('enquiryForm');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const fields = [
    `Enquiry: ${data.get('interest')}`,
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    `Message: ${data.get('message') || 'Not provided'}`
  ];
  const message = `Hello IKOONA TechVerse,\n\n${fields.join('\n')}`;
  document.getElementById('sendWhatsApp').href = `https://wa.me/918796912164?text=${encodeURIComponent(message)}`;
  document.getElementById('sendEmail').href = `mailto:info@ikoona.in?subject=${encodeURIComponent('New IKOONA Website Enquiry - ' + data.get('interest'))}&body=${encodeURIComponent(message)}`;
  document.getElementById('formSuccess').hidden = false;
  document.getElementById('formActions').hidden = false;
  document.getElementById('formSuccess').scrollIntoView({behavior:'smooth',block:'nearest'});
});

// Load the visual and interaction enhancement layer after the base site script.
const enhancementScript = document.createElement('script');
enhancementScript.src = 'enhancements.js';
document.body.appendChild(enhancementScript);
