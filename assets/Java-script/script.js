 function selectCountry(code, name) {
    document.getElementById('selected-flag').src = `https://flagcdn.com/w40/${code}.png`;
    document.getElementById('selected-country-name').textContent = name;
  }


   // Mobile sidebar functionality
      document.addEventListener('DOMContentLoaded', function() {
        const sidebar = document.querySelector('.sidebar');
        const sidebarToggle = document.getElementById('sidebarToggle');
        const closeSidebar = document.getElementById('closeSidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        
        sidebarToggle.addEventListener('click', function() {
          sidebar.classList.add('show');
          overlay.classList.add('show');
        });
        
        closeSidebar.addEventListener('click', function() {
          sidebar.classList.remove('show');
          overlay.classList.remove('show');
        });
        
        overlay.addEventListener('click', function() {
          sidebar.classList.remove('show');
          this.classList.remove('show');
        });
      });
      
      // Country selection function
      function selectCountry(code, name) {
        document.getElementById('selected-flag').src = `https://flagcdn.com/w40/${code}.png`;
        document.getElementById('selected-country-name').textContent = name;
      }