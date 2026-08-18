/* Compact Work section controller */
document.addEventListener('DOMContentLoaded', () => {
    const work = document.querySelector('.portfolio-work');
    if (!work) return;

    const projects = {
        restaurant: { index: '01 / 03', type: 'FEATURED SYSTEM', category: 'WEB APPLICATION · MANAGEMENT SYSTEM', title: 'Restaurant<br>Management<br>System', description: 'A unified workspace that makes restaurant operations simpler—from orders and tables to kitchen, inventory, employees, and customers.', tags: ['HTML', 'CSS', 'JAVASCRIPT', 'BOOTSTRAP'], url: 'https://restaurant-management-system-gqf52ehm5-areeba-noor-uis-projects.vercel.app/', label: 'OPEN LIVE PROJECT', theme: 'pw-restaurant', visual: 'OPERATIONS / OVERVIEW' },
        chat: { index: '02 / 03', type: 'REAL-TIME APP', category: 'FIREBASE · REAL-TIME MESSAGING', title: 'Real-Time<br>Chat<br>System', description: 'A real-time chat application built around secure authentication, live conversations, and a focused messaging experience.', tags: ['JAVASCRIPT', 'FIREBASE', 'FIRESTORE'], url: 'https://real-time-chat-system-firebase.vercel.app/chat.html', label: 'OPEN LIVE PROJECT', theme: 'pw-chat', visual: 'CONVERSATION / ONLINE' },
        portfolio: { index: '03 / 03', type: 'PERSONAL WEB', category: 'INTERACTIVE WEB · PERSONAL BRAND', title: 'My<br>Developer<br>Portfolio', description: 'A personal space for the work I have built, the skills I am growing, and the direction I am taking in software and AI.', tags: ['HTML', 'CSS', 'JAVASCRIPT'], url: '#home', label: 'VIEW PORTFOLIO', theme: 'pw-portfolio', visual: 'PERSONAL / 2026' }
    };
    const display = work.querySelector('.portfolio-work__display');
    const buttons = [...work.querySelectorAll('.pw-project')];
    const fields = { index: work.querySelector('.pw-display__index'), type: work.querySelector('.pw-display__type'), category: work.querySelector('.pw-display__category'), title: work.querySelector('.pw-display__copy h3'), description: work.querySelector('.pw-display__description'), tags: work.querySelector('.pw-display__tags'), link: work.querySelector('.pw-display__link'), visual: work.querySelector('.pw-display__visual > p'), number: work.querySelector('.pw-display__number') };
    const show = (key) => {
        const project = projects[key];
        display.classList.add('is-switching');
        window.setTimeout(() => {
            fields.index.textContent = project.index; fields.type.textContent = project.type; fields.category.textContent = project.category; fields.title.innerHTML = project.title; fields.description.textContent = project.description; fields.tags.innerHTML = project.tags.map(tag => `<li>${tag}</li>`).join(''); fields.link.href = project.url; fields.link.firstChild.textContent = `${project.label} `; fields.visual.textContent = project.visual; fields.number.textContent = project.index.slice(0, 2); fields.visual.parentElement.classList.remove('pw-restaurant', 'pw-chat', 'pw-portfolio'); fields.visual.parentElement.classList.add(project.theme);
            display.classList.remove('is-switching');
        }, 160);
        buttons.forEach(button => { const active = button.dataset.project === key; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', active); });
    };
    buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.project)));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
    work.querySelectorAll('.pw-reveal').forEach(element => observer.observe(element));
});
