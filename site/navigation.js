const menu = document.getElementById('index-menu');
const compact = matchMedia('(max-width: 840px)');
const setMenu = () => { menu.open = !compact.matches; };
compact.addEventListener('change', setMenu);
setMenu();
document.querySelector('.search-bar').hidden = false;
