// Dark Mode Toggle Logic
document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  
  // Retrieve theme choice or detect system settings
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  // Set active theme attributes and update button states
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateToggleButtons(theme);
  };

  // Update button screen reader accessibility indicators
  const updateToggleButtons = (theme) => {
    themeToggleBtns.forEach(btn => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Activate Light Mode' : 'Activate Dark Mode');
    });
  };

  // Toggle switch trigger callback
  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Add temporary styling class to enable smooth transition only during toggle
    document.documentElement.classList.add('theme-transitioning');
    setTheme(newTheme);
    
    // Remove temporary class after transition ends (300ms matches variables.css standard duration)
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 300);
  };

  // Bind click handlers to theme button elements
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  // Listen to system preference alterations in real-time
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // Apply initial theme immediately on load
  const initialTheme = getPreferredTheme();
  setTheme(initialTheme);
});
