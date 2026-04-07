var fullName = "John Doe";
const age = 30;
const pages = {
    home: '<div class="hero"><div class="hero-text">Studio <span>58</span></div></div><div class="content"><h1>Welcome to Studio 58</h1><p>At Studio 58, we specialize in crafting modern, responsive, and visually engaging digital experiences that help businesses stand out in an increasingly competitive online world. Our team combines creativity with technical expertise to deliver websites that are not only beautiful, but also fast, functional, and built for real results.</p><p> We believe that every brand has a story worth telling. Thats why we take the time to understand your vision, your goals, and your audience before bringing your ideas to life through thoughtful design and clean, efficient code. Whether youre a startup looking to establish your presence or an established business ready to elevate your brand, we are here to help you grow.</p><p>From custom website development and UI/UX design to performance optimization and mobile responsiveness, Studio 58 is committed to delivering solutions that make an impact. We dont just build websites — we create digital experiences that connect, engage, and convert.</p></div>',
    projects: '<div class="projects"><h1>Projects</h1><div class="two-projects"><div class="project-holder1"><div class="project-button">VISIT</div></div><div class="project-holder2"><div class="project-button">VISIT</div></div></div><div class="two-projects"><div class="project-holder3"><div class="project-button">VISIT</div></div><div class="project-holder4"><div class="project-button">VISIT</div></div></div></div>',
    services: '<div class="services"><h1>Services</h1><div class="services-holder"><div class="services-img1"></div><div class="services-text"><p>At Studio 58, we take pride in delivering some of the highest-quality code in the industry. Every line we write is carefully structured, optimized, and built with performance, scalability, and maintainability in mind. We follow modern development standards and best practices to ensure our websites are fast, secure, and responsive across all devices. Our focus isnt just on making things work — its on making them work efficiently and reliably, creating a strong foundation that supports long-term growth and success.</p></div></div><div class="services-holder"><div class="services-text"><p>Our team is made up of passionate designers and developers who are dedicated to excellence in everything they do. We value creativity, collaboration, and attention to detail, working closely together to bring each project to life. With a strong commitment to innovation and continuous learning, we stay ahead of industry trends to deliver cutting-edge solutions. At Studio 58, we dont just work as a team — we build relationships with our clients and treat every project as if it were our own.</p></div><div class="services-img2"></div></div>',
    contact: '<div class="projects"><h1>Projects</h1><div class="two-projects"><div class="project-holder1"><div class="project-button">VISIT</div></div><div class="project-holder2"><div class="project-button">VISIT</div></div></div><div class="two-projects"><div class="project-holder3"><div class="project-button">VISIT</div></div><div class="project-holder4"><div class="project-button">VISIT</div></div></div></div>',
};

// DOM References
const app = document.querySelector('#app');
const links = document.querySelectorAll('nav a');

// Event Listeners


function setActiveLink(clickedLink){
    links.forEach((link) => link.classList.remove("active"));
    clickedLink.classList.add("active");
}

function loadpage(pageID) {
    app.innerHTML = pages[pageID];
}

function handleClick(e) {
    e.preventDefault();
    const pageID = e.target.id;
    setActiveLink(e.target);
    console.log(pageID);
    loadpage(pageID);
}

links.forEach((link) => {
    console.log(link);
    link.addEventListener('click', handleClick);
});


function test(){
    console.log("Hello World! (from test function)", fullName, age);
}

test();

loadpage("home");