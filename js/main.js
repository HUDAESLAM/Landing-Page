function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

window.addEventListener('scroll',function(){
  this.document.querySelectorAll('.fade-in').forEach(el =>{
    const postion = el.getBoundingClientRect().top;

    if(postion < window.innerHeight - 50){
      el.classList.add("show");
    }
  })
})

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  nav.classList.toggle('scrolled', window.scrollY > 50);
});