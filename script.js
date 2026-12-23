const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();

const menuToggle = $('#menuToggle');
const nav = $('#nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('#nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const progress = $('#scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
}, {passive:true});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.12});
$$('.reveal').forEach(el => observer.observe(el));

const form = $('#projectForm');
const steps = $$('.form-step', form);
const back = $('#backBtn');
const next = $('#nextBtn');
const submit = $('#submitBtn');
const status = $('#stepStatus');
const fill = $('#progressFill');
let current = 0;

function showStep(index) {
  current = index;
  steps.forEach((step, i) => step.classList.toggle('active', i === current));
  back.disabled = current === 0;
  next.hidden = current === steps.length - 1;
  submit.hidden = current !== steps.length - 1;
  status.textContent = `${String(current+1).padStart(2,'0')} / ${String(steps.length).padStart(2,'0')}`;
  fill.style.width = `${(current+1)/steps.length*100}%`;
}
function validateStep() {
  const active = steps[current];
  if (current === 0 && !active.querySelector('input[type="radio"]:checked')) {
    alert('Please choose the type of software you need.');
    return false;
  }
  const required = [...active.querySelectorAll('[required]')].filter(el => el.type !== 'radio');
  for (const field of required) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return false;
    }
  }
  return true;
}
next.addEventListener('click', () => {
  if (validateStep()) showStep(Math.min(current+1, steps.length-1));
});
back.addEventListener('click', () => showStep(Math.max(current-1, 0)));
form.addEventListener('submit', event => {
  if (!validateStep()) {
    event.preventDefault();
    return;
  }
  submit.disabled = true;
  submit.innerHTML = 'Sending… <span>↗</span>';
});
showStep(0);
