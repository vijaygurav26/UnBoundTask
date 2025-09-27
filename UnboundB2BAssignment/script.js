const section1MenuBtn = document.getElementById('section1-menuBtn');
const section2Card = document.getElementById('section2-card');
const section2PagesLink = document.getElementById('section2-pagesLink');
const section2EmailMarketingLink = document.getElementById('section2-emailMarketingLink');
const section3Main = document.getElementById('section3-main');
const section4BottomSheet = document.getElementById('section4-bottomSheet');
const section4Handle = document.getElementById('section4-handle');
const section5Modal = document.getElementById('section5-modal');

// menu button show
section1MenuBtn.addEventListener('click', ()=> section2Card.classList.toggle('show'));

// showing images when clicking the page section
section2PagesLink.addEventListener('click', e=>{
  e.preventDefault();
  section3Main.innerHTML = `
    <div class="section3-thumb"><img src="./images/image-3.jpeg" alt="Page 1"></div>
    <div class="section3-thumb"><img src="./images/image-4.jpeg" alt="Page 2"></div>
  `;
  section2Card.classList.remove('show');
});

// email marketing click then show the 3 images
section2EmailMarketingLink.addEventListener('click', e=>{
  e.preventDefault();
  section3Main.innerHTML = `
    <div class="section3-thumb" id="sec3"><img src="./images/image-5.jpeg" alt="Email 1"></div>
    <div class="section3-thumb" id="sec3"><img src="./images/image-6.jpeg" alt="Email 2"></div>
    <div class="section3-thumb" id="sec3"><img src="./images/image-7.jpeg" alt="Email 3"></div>
  `;
  section2Card.classList.remove('show');
});

section4Handle.addEventListener('click', () => section4BottomSheet.classList.toggle('active'));
document.getElementById('section4-loginBtn').addEventListener('click', ()=>{
  section5Modal.style.display="flex"; 
  section4BottomSheet.classList.remove('active');
});

document.getElementById('section4-signupBtn').addEventListener('click', ()=>{
  section5Modal.style.display="flex"; section4BottomSheet.classList.remove('active');
});

function closeModal(id){ document.getElementById(id).style.display="none"; }
window.onclick = e => { if(e.target === section5Modal) closeModal('section5-modal'); }
