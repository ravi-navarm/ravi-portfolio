const projects = [
  {name:'stock-sentiment-platform', category:'featured ml', language:'Python / Streamlit', year:'2025', description:'Real-time stock sentiment and price movement platform combining news or social sentiment signals with market indicators for prediction and dashboarding.', url:'https://github.com/coolmaark/stock-sentiment-platform'},
  {name:'CFB_Analytics', category:'featured ml', language:'Jupyter Notebook', year:'2025', description:'College football analytics project using machine learning models for team ratings and performance prediction with interactive reporting.', url:'https://github.com/coolmaark/CFB_Analytics'},
  {name:'Scraptell-Server', category:'featured fullstack', language:'Node.js / GraphQL', year:'2024', description:'Backend server for a scrap-selling platform with APIs supporting pickup requests, scheduling, pricing, and order tracking workflows.', url:'https://github.com/coolmaark/Scraptell-Server'},
  {name:'ScrapTell', category:'featured fullstack', language:'Handlebars / JavaScript', year:'2023', description:'Full-stack scrap selling web application with user registration, scrap pickup management, order workflows, and server-rendered UI.', url:'https://github.com/coolmaark/ScrapTell'},
  {name:'Twitter-Clone', category:'fullstack', language:'TypeScript', year:'2024', description:'Social media clone focused on modern frontend architecture, reusable components, state handling, and user interaction flows.', url:'https://github.com/coolmaark/Twitter-Clone'},
  {name:'Defensive-Modelling-of-fake-news-through-online-social-networks', category:'ml', language:'HTML / ML', year:'2024', description:'Fake-news defense and detection project exploring online social network content patterns and classification-driven analysis.', url:'https://github.com/coolmaark/Defensive-Modelling-of-fake-news-through-online-social-networks'},
  {name:'invoicegen', category:'fullstack', language:'Python', year:'2023', description:'Invoice generation utility built to automate document creation and simplify repetitive billing/reporting tasks.', url:'https://github.com/coolmaark/invoicegen'},
  {name:'Maze-Generator', category:'coding', language:'Python', year:'2023', description:'Algorithmic maze generation project demonstrating problem solving, data structures, path logic, and visual generation concepts.', url:'https://github.com/coolmaark/Maze-Generator'},
  {name:'Plagiarism-Checker-Using-NLTK', category:'ml', language:'HTML / Python NLP', year:'2023', description:'NLP-based plagiarism checker using text preprocessing and similarity logic to compare documents and identify overlap.', url:'https://github.com/coolmaark/Plagiarism-Checker-Using-NLTK'},
  {name:'Snake-Game', category:'coding', language:'Python', year:'2022', description:'Classic Snake game using Python Turtle with keyboard controls, movement logic, scoring, and collision handling.', url:'https://github.com/coolmaark/Snake-Game'},
  {name:'TaskLiist', category:'fullstack', language:'HTML', year:'2025', description:'Task list application for organizing simple productivity workflows with a clean web interface.', url:'https://github.com/coolmaark/TaskLiist'},
  {name:'Project-Test', category:'coding', language:'C++', year:'2024', description:'C++ project repository for practicing structured programming, debugging, and implementation patterns.', url:'https://github.com/coolmaark/Project-Test'},
  {name:'SME-Assignment', category:'coding', language:'C++', year:'2024', description:'C++ assignment repository focused on algorithmic implementation and software engineering fundamentals.', url:'https://github.com/coolmaark/SME-Assignment'},
  {name:'evproject', category:'fullstack', language:'EJS', year:'2023', description:'Web application project using EJS templates and server-side rendering for dynamic content delivery.', url:'https://github.com/coolmaark/evproject'},
  {name:'ScrapTel-1', category:'fullstack', language:'HTML', year:'2023', description:'Early iteration of the ScrapTell concept with static web pages and customer-facing scrap service flows.', url:'https://github.com/coolmaark/ScrapTel-1'},
  {name:'_scraptel', category:'fullstack', language:'EJS', year:'2023', description:'Forked ScrapTell-related web application repository using EJS templates and MVC-style structure.', url:'https://github.com/coolmaark/_scraptel'},
  {name:'ScrapTel', category:'fullstack', language:'HTML', year:'2023', description:'Scrap service website prototype showcasing the idea, pages, and frontend flow for selling scrap online.', url:'https://github.com/coolmaark/ScrapTel'},
  {name:'AboutMe', category:'fullstack', language:'CSS', year:'2022', description:'Personal intro website project demonstrating early frontend styling, layout, and portfolio presentation.', url:'https://github.com/coolmaark/AboutMe'},
  {name:'mounika-E', category:'fullstack', language:'Repository', year:'2026', description:'Public repository from Ravi’s GitHub profile. Included for complete profile visibility and direct exploration.', url:'https://github.com/coolmaark/mounika-E'},
  {name:'coolmaark', category:'fullstack', language:'Profile Repo', year:'2023', description:'GitHub profile repository associated with the coolmaark account.', url:'https://github.com/coolmaark/coolmaark'}
];

const grid = document.getElementById('projectsGrid');
function renderProjects(filter='all'){
  grid.innerHTML = '';
  projects.filter(p => filter === 'all' || p.category.includes(filter)).forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'project-card reveal active';
    card.style.transitionDelay = `${Math.min(index * 0.04, 0.25)}s`;
    card.innerHTML = `
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <div class="project-meta">
        <span class="project-tag">${project.language}</span>
        <span class="project-tag">${project.year}</span>
      </div>
      <div class="project-links"><a href="${project.url}" target="_blank" rel="noreferrer">View Repository <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div>
    `;
    grid.appendChild(card);
  });
}
renderProjects();

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('active'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('show')));

const dot = document.querySelector('.cursor-dot');
const outline = document.querySelector('.cursor-outline');
window.addEventListener('mousemove', e => {
  dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`;
  outline.style.left = `${e.clientX}px`; outline.style.top = `${e.clientY}px`;
});
