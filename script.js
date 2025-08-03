const sections=document.querySelectorAll('.section');

const revealOnScroll=()=>{
    const windowHeight=window.innerHeight;

    sections.forEach(section=>{
        const sectionTop=section.getBoundingClientRect().top;

        if(sectionTop<windowHeight-100){
            section.classList.add('visible');
        }
    });
};
const scrollToPage=(id)=>{
    document.getElementById(id).scrollIntoView({behavior:'smooth'});
};
window.addEventListener('scroll',revealOnScroll);
window.addEventListener('load',revealOnScroll);