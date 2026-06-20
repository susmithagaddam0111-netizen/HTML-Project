// API Integration & Blog Grid Rendering
document.addEventListener('DOMContentLoaded', () => {
  const blogContainer = document.getElementById('blog-posts-container');
  const apiEndpoint = 'https://jsonplaceholder.typicode.com/posts';
  
  // Custom categories to assign randomly to mock blog posts
  const categories = ['Productivity', 'Collaboration', 'Cloud Integration', 'Design System', 'SaaS Growth', 'Team Management'];

  // --- Render Skeleton Loaders ---
  const renderSkeletons = () => {
    blogContainer.innerHTML = '';
    for (let i = 0; i < 6; i++) {
      const skeletonCard = document.createElement('div');
      skeletonCard.className = 'skeleton-card';
      skeletonCard.innerHTML = `
        <div class="skeleton-line" style="width: 30%; height: 12px;"></div>
        <div class="skeleton-title"></div>
        <div class="skeleton-line" style="width: 100%;"></div>
        <div class="skeleton-line" style="width: 90%;"></div>
        <div class="skeleton-line" style="width: 40%; height: 12px; margin-top: 15px; margin-bottom: 0;"></div>
      `;
      blogContainer.appendChild(skeletonCard);
    }
  };

  // --- Render Error State ---
  const renderError = (message) => {
    blogContainer.innerHTML = `
      <div class="api-state animate-on-scroll animated zoom-in">
        <svg class="api-error-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
        <p class="api-error-text">${message}</p>
        <button id="api-retry-btn" class="btn btn-primary btn-sm">
          <svg style="width:16px;height:16px;margin-right:6px;fill:currentColor;vertical-align:middle;display:inline-block;" viewBox="0 0 24 24">
            <path d="M17.65 6.35A7.95 7.95 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
          </svg>
          Retry Loading
        </button>
      </div>
    `;

    // Hook up retry action
    const retryBtn = document.getElementById('api-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', fetchPosts);
    }
  };

  // --- Render Empty State ---
  const renderEmpty = () => {
    blogContainer.innerHTML = `
      <div class="api-state animate-on-scroll animated zoom-in">
        <svg class="api-error-icon" style="fill: var(--text-muted);" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm14 1H4v3h12V6zM4 11v4h12v-4H4z" clip-rule="evenodd"/>
        </svg>
        <p class="api-error-text">No articles found at the moment.</p>
      </div>
    `;
  };

  // --- Render Blog Cards ---
  const renderPosts = (posts) => {
    blogContainer.innerHTML = '';
    
    posts.forEach((post, index) => {
      // Create element
      const card = document.createElement('article');
      card.className = 'blog-card animate-on-scroll animated fade-in-up';
      card.style.transitionDelay = `${index * 100}ms`;

      // Select random category
      const category = categories[index % categories.length];

      // Format title (capitalize first letter)
      const formattedTitle = post.title.charAt(0).toUpperCase() + post.title.slice(1);
      const formattedBody = post.body.charAt(0).toUpperCase() + post.body.slice(1);

      card.innerHTML = `
        <span class="blog-category">${category}</span>
        <h3 class="blog-title">${formattedTitle}</h3>
        <p class="blog-excerpt">${formattedBody}</p>
        <a href="#" class="blog-readmore" aria-label="Read full article: ${formattedTitle}">
          Read Article
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </a>
      `;

      blogContainer.appendChild(card);
    });
  };

  // --- Fetch API Handler ---
  async function fetchPosts() {
    renderSkeletons();
    
    try {
      const response = await fetch(`${apiEndpoint}?_limit=6`);
      
      if (!response.ok) {
        throw new Error(`HTTP Error Status: ${response.status}`);
      }
      
      const posts = await response.json();
      
      if (!posts || posts.length === 0) {
        renderEmpty();
      } else {
        renderPosts(posts);
      }
      
    } catch (error) {
      console.error('Failed fetching mock blog posts:', error);
      
      let userFriendlyMessage = 'Something went wrong while fetching articles. Check your connection.';
      if (!navigator.onLine) {
        userFriendlyMessage = 'You appear to be offline. Please connect to the internet and try again.';
      }
      
      renderError(userFriendlyMessage);
      
      if (window.appToast) {
        window.appToast('Error loading blog posts. Please retry.', 'error');
      }
    }
  }

  // Kickoff fetch on initialization
  fetchPosts();
});
