// Menu show and hide for mobile view_port

// const menu = document.getElementById("menu");
// const menuBtn = document.getElementById("menu_btn");

// menuBtn.addEventListener('click', () => {
//     // Toggle hidden first (for visibility)
//     menu.classList.toggle('hidden');

//     // Small delay for transform effect to apply
//     setTimeout(() => {
//       menu.classList.toggle('scale-x-0');
//     }, 100);
//   });




  const menuBtn = document.getElementById('menu_btn');
  const menu = document.getElementById('menu');
  let isOpen = false;

  menuBtn.addEventListener('click', () => {
    if (!isOpen) {
      //  Smooth open
      menu.classList.remove('scale-0', 'opacity-0', 'pointer-events-none');
      menu.classList.add('scale-100', 'opacity-100');
      isOpen = true;
    } else {
      //  Smooth close
      menu.classList.remove('scale-100', 'opacity-100');
      menu.classList.add('scale-0', 'opacity-0', 'pointer-events-none');
      isOpen = false;
    }
  });



