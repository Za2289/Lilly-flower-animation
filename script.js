document.addEventListener('DOMContentLoaded', () => {
    const lily = document.getElementById('lily');
    const btn  = document.getElementById('bloomBtn');
  
    function toggleBloom(){
      const open = lily.classList.toggle('open');
      btn.textContent = open ? 'Close Lily' : 'Open Lily';
      btn.setAttribute('aria-pressed', String(open));
    }
  
    btn.addEventListener('click', toggleBloom);
  });
  