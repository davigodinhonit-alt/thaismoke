/**
 * Critical Fix for Loader Visibility
 */
export function forceEntry() {
  console.log('[ThaiSmoke] Running emergency entry fix...');
  
  const loader = document.getElementById('loader');
  const home = document.getElementById('home');
  
  if (loader) {
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    setTimeout(() => loader.style.display = 'none', 1000);
  }
  
  if (home) {
    home.classList.add('on');
    home.style.display = 'block';
    home.style.opacity = '1';
  }
  
  document.body.style.overflow = 'visible';
}
