
function initTypewriter() {
  const elements = document.querySelectorAll('.typewriter');
  elements.forEach(el => {
    const text = el.textContent;
    el.innerHTML = '';
    
    const container = document.createElement('span');
    container.className = 'typewriter-container';
    
    const typedText = document.createElement('span');
    typedText.className = 'typewriter-text';
    typedText.style.width = '0';
    typedText.textContent = text;
    
    container.appendChild(typedText);
    el.appendChild(container);
    
 
    void container.offsetWidth;
    
    typedText.style.animation = `
      typewriter ${text.length / 15}s steps(${text.length}) 1s 1 normal both,
      blinkCursor 750ms steps(${text.length}) infinite
    `;
  });
}


function initParallax() {
  const entries = document.querySelectorAll('.diary-entry');
  
  window.addEventListener('scroll', () => {
    entries.forEach(entry => {
      const rect = entry.getBoundingClientRect();
      const offset = rect.top / window.innerHeight;
      
      if (offset < 0.8) {
        entry.style.transform = `translateY(${offset * 20}px)`;
      }
    });
  });
}

function initMemoryFragments() {
  const fragments = document.querySelectorAll('.memory-fragment');
  
  fragments.forEach(frag => {
    frag.addEventListener('click', function() {
      this.classList.toggle('active');

      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
}


document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initParallax();
  initMemoryFragments();
  

  const style = document.createElement('style');
  style.textContent = `
    .ripple-effect {
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
    }
    
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    .memory-fragment.active {
      background: rgba(74, 144, 226, 0.1) !important;
      border-left: 2px solid var(--accent) !important;
    }
  `;
  document.head.appendChild(style);
});


function initCoverPage() {

    const particles = document.querySelector('.particles');
    if (particles) {
        let particlesHTML = '';
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 0.5 + 0.5;
            const opacity = Math.random() * 0.3 + 0.1;
            particlesHTML += `<circle cx="${x}%" cy="${y}%" r="${size}" fill="white" opacity="${opacity}"/>`;
        }
        particles.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">${particlesHTML}</svg>`;
    }

    const accessBtn = document.querySelector('.access-button');
    if (accessBtn) {
        accessBtn.addEventListener('mouseenter', () => {
            const glow = document.createElement('div');
            glow.className = 'button-glow';
            accessBtn.appendChild(glow);
            setTimeout(() => glow.remove(), 1000);
        });
    }
}


function addGlowEffectStyle() {
    const style = document.createElement('style');
    style.textContent = `
        .button-glow {
            position: absolute;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at center, rgba(74, 144, 226, 0.4) 0%, transparent 70%);
            animation: fadeOut 1s forwards;
        }
        @keyframes fadeOut {
            to { opacity: 0; transform: scale(1.5); }
        }
    `;
    document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', () => {
    initCoverPage();
    addGlowEffectStyle();
});
function enterMemoryArchive() {

    const btn = document.querySelector('.access-button');
    btn.classList.add('clicked');
    

    document.body.style.animation = 'fadeOut 0.8s forwards';
    

    setTimeout(() => {
        window.location.href = "main.html"; 
    }, 800);
}


function addPageTransitionStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            to { opacity: 0; transform: scale(0.98); }
        }
        .access-button.clicked {
            transform: scale(0.95);
            background: rgba(74, 144, 226, 0.3) !important;
        }
    `;
    document.head.appendChild(style);
}


document.addEventListener('DOMContentLoaded', () => {
    initCoverPage();
    addGlowEffectStyle();
    addPageTransitionStyles();
});

function showImagesInPage() {
  const imagePaths = [
    "image/1.png",
    "image/2.png",
    "image/3.png",
    "image/4.png"
  ];

  const container = document.getElementById("image-gallery");
  container.innerHTML = "";

  imagePaths.forEach(path => {
    const img = document.createElement("img");
    img.src = path;
    img.style.width = "200px";
    img.style.margin = "10px";
    container.appendChild(img);
  });
}
