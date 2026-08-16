  const menuIcon = document.querySelector('.header-menu-icon');
  const header = document.querySelector('.header');
  const menu = document.querySelector('.header-menu');
  let isOpen = false;

  menuIcon.addEventListener('click', () => {
    if (!isOpen) {
    
      const menuHeight = menu.scrollHeight; 
      menu.style.height = menuHeight + "px";
      menu.style.opacity = "1";
      header.style.height = "min-content";
    } else {
   
      menu.style.height = "0";
      menu.style.opacity = "0";
    }
    isOpen = !isOpen;
  });
