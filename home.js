// Loading
window.addEventListener('load',()=>{
  setTimeout(()=>document.querySelector('.loader').classList.add('hidden'),2000)
})

// Cursor
const cursor=document.querySelector('.cursor')
document.addEventListener('mousemove',e=>{
  gsap.to(cursor,{x:e.clientX,y:e.clientY,duration:0.2})
})

// Typing Effect
const roles=["Full Stack Developer","Frontend Engineer","Backend Developer",]
let roleIndex=0,charIndex=0
function type(){
  const typing=document.getElementById('typing')
  if(charIndex<roles[roleIndex].length){
    typing.textContent+=roles[roleIndex].charAt(charIndex)
    charIndex++
    setTimeout(type,80)
  }else{
    setTimeout(erase,2000)
  }
}
function erase(){
  const typing=document.getElementById('typing')
  if(charIndex>0){
    typing.textContent=roles[roleIndex].substring(0,charIndex-1)
    charIndex--
    setTimeout(erase,50)
  }else{
    roleIndex=(roleIndex+1)%roles.length
    setTimeout(type,500)
  }
}
type()

document.documentElement.classList.add('js-loaded'); // enables animations only if JS loads

// Hero Image Slide In - simplified trigger
window.addEventListener('load',()=>{
  setTimeout(()=>{
    document.getElementById('heroImg').classList.add('animate-in')
  },600)
})



// Skill Bars
ScrollTrigger.create({
  trigger:'#skills',
  start:'top 80%',
  onEnter:()=>{
    document.querySelectorAll('.skill-bar-fill').forEach(bar=>{
      bar.style.width=bar.dataset.width
    })
  }
})

// Particles
const canvas=document.getElementById('particles')
const ctx=canvas.getContext('2d')
canvas.width=window.innerWidth
canvas.height=window.innerHeight
let particles=[]
for(let i=0;i<80;i++){
  particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:Math.random()*0.5-0.25,vy:Math.random()*0.5-0.25,r:1.5})
}
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  ctx.fillStyle='rgba(212,175,55,0.5)'
  particles.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy
    if(p.x<0||p.x>canvas.width)p.vx*=-1
    if(p.y<0||p.y>canvas.height)p.vy*=-1
    ctx.beginPath()
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
    ctx.fill()
  })
  requestAnimationFrame(animateParticles)
}
animateParticles()

// Navbar active link
window.addEventListener('scroll',()=>{
  document.querySelectorAll('section').forEach(sec=>{
    if(window.scrollY>=sec.offsetTop-200){
      document.querySelectorAll('nav a').forEach(a=>{
        a.classList.remove('active')
        if(a.getAttribute('href')=='#'+sec.id)a.classList.add('active')
      })
    }
  })
})
// Fade in sections on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, {
  threshold: 0.15, // triggers when 15% of section is visible
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.fade-section').forEach(section => {
  observer.observe(section);
});

// Project Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
   
    // Filter projects
    projectCards.forEach(card => {
      if(filter === 'all' || card.dataset.category === filter){
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});


 // Form
    function handleSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('.submit-btn');
      btn.textContent = 'Sent ✓';
      btn.style.opacity = '0.6';
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.style.opacity = '1';
        e.target.reset();
      }, 2500);
    }
// Form submit
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault()
  alert('Message sent! I will get back to you soon.')
  e.target.reset()
})

lucide.createIcons()