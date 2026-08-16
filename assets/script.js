const scroller = document.querySelector(".scroller");
const track = scroller.querySelector(".scroller-track");

track.innerHTML += track.innerHTML;

let position = 0;
const scrollSpeed = 0.6;

function animateScroll() {
  position -= scrollSpeed;

  if (Math.abs(position) >= track.scrollWidth / 2) {
    position = 0;
  }

  track.style.transform = `translateX(${position}px)`;

  requestAnimationFrame(animateScroll);
}

animateScroll();


const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const questionBtn = item.querySelector('.faq-question');

  questionBtn.addEventListener('click', () => {
    item.classList.toggle('active');

    faqItems.forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.querySelector('.header-menu-icon');
  const header = document.querySelector('.header');
  const menu = document.querySelector('.header-menu');
  let isOpen = false;       
  let isAnimating = false;  
  let transitionHandlerRef = null;
  let scrollDebounce;

  if (!menuIcon || !menu || !header) {
    console.warn("Header menu script: missing DOM elements.");
    return;
  }

  const removeTransitionHandler = () => {
    if (transitionHandlerRef) {
      menu.removeEventListener('transitionend', transitionHandlerRef);
      transitionHandlerRef = null;
    }
  };

  const getComputedHeightPx = () => getComputedStyle(menu).height;

  const animateHeightTo = (targetPx, finalOpenState) => {
    removeTransitionHandler();

    const currentHeight = getComputedHeightPx();

    if (currentHeight === targetPx) {
      finalizeState(finalOpenState);
      return;
    }

    menu.style.height = currentHeight;
    menu.offsetHeight;

    if (finalOpenState) menu.classList.add('open');

    menu.style.height = targetPx;
    menu.style.opacity = finalOpenState ? '1' : '0';

    isAnimating = true;

    transitionHandlerRef = (e) => {
      if (e.propertyName !== 'height') return;

      if (finalOpenState) {
        menu.style.height = 'auto';
        menu.style.opacity = '1';
        isOpen = true;
      } else {

        menu.classList.remove('open');
        menu.style.height = '0';
        menu.style.opacity = '0';
        isOpen = false;
      }

      isAnimating = false;
      removeTransitionHandler();
    };

    menu.addEventListener('transitionend', transitionHandlerRef);
  };

  const finalizeState = (finalOpenState) => {
    removeTransitionHandler();
    if (finalOpenState) {
      menu.classList.add('open');
      menu.style.height = 'auto';
      menu.style.opacity = '1';
      isOpen = true;
    } else {
      menu.classList.remove('open');
      menu.style.height = '0';
      menu.style.opacity = '0';
      isOpen = false;
    }
    isAnimating = false;
  };

  const openMenu = () => {
    const target = menu.scrollHeight + 'px';
    animateHeightTo(target, true);
  };

  const closeMenu = () => {
    animateHeightTo('0px', false);
  };

  const toggleMenu = () => {
    if (isOpen) closeMenu();
    else openMenu();
  };

  menuIcon.addEventListener('click', (e) => {
    e.preventDefault();
    toggleMenu();
  });

  const handleCloseOnScroll = () => {
    clearTimeout(scrollDebounce);
    scrollDebounce = setTimeout(() => {
      if (isOpen) {
        closeMenu();
      }
    }, 80);
  };

  window.addEventListener('scroll', handleCloseOnScroll, { passive: true });
  window.addEventListener('wheel', handleCloseOnScroll, { passive: true });
  window.addEventListener('touchstart', handleCloseOnScroll, { passive: true });
});


document.addEventListener("DOMContentLoaded", () => {
  const btnLefts = document.querySelectorAll('.btn-left');
  const btnRights = document.querySelectorAll('.btn-right');
  const pricingTabs = document.querySelector('.pricing-tabs');

  const activateLeft = () => {
    pricingTabs.classList.remove('active');
    btnLefts.forEach(btn => btn.classList.add('active'));
    btnRights.forEach(btn => btn.classList.remove('active'));
  };

  const activateRight = () => {
    pricingTabs.classList.add('active');
    btnRights.forEach(btn => btn.classList.add('active'));
    btnLefts.forEach(btn => btn.classList.remove('active'));
  };

  btnLefts.forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      activateLeft();
    });
  });

  btnRights.forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      activateRight();
    });
  });
});

  // $('.owl-carousel').owlCarousel({
  //   loop: true,
  //   margin: 10,
  //   nav: true,
  //   autoplay:true,
  //   autoplayTimeout:3000,
  //   autoplayHoverPause:false,
  //   responsive: {
  //     0: { items: 1, stagePadding:0 },
  //     768: { items: 2, stagePadding:0 },
  //     1000: { items: 3, stagePadding:50 }
  //   }
  // });

$('.owl-carousel.continuous-scroll').owlCarousel({
  loop: true,
  margin: 10,
  nav: false,
  mouseDrag: true,        
  touchDrag: true,
  autoplayHoverPause: true,
  dots: true,
  autoplay: false,
  responsive: {
    0: { items: 1 },
    600: { items: 2 },
    1000: { items: 3 }
  }
});

const card = document.querySelector('.card-box-wrapper');
const texts = document.querySelectorAll('.toggle-text');
const cardBox = document.querySelectorAll('.card-toggle-txt');

texts.forEach(text => {
  text.dataset.originalText = text.textContent;
});

cardBox.forEach(box => {
  const computedBg = getComputedStyle(box).backgroundColor;
  box.dataset.originalBg = computedBg || '';
});

card.addEventListener('mouseenter', () => {
  texts.forEach(text => {
    text.textContent = 'Done';
    text.style.color = 'rgb(8, 163, 6)';
  });

  cardBox.forEach(box => {
    box.style.backgroundColor = 'rgb(180, 253, 178)';
  });
});

card.addEventListener('mouseleave', () => {
  texts.forEach(text => {
    text.textContent = text.dataset.originalText;
    text.style.color = '';
  });

  cardBox.forEach(box => {
    const original = box.dataset.originalBg;
    if (original) {
      box.style.backgroundColor = original;
    } else {
      box.style.removeProperty('background-color');
    }
  });
});
