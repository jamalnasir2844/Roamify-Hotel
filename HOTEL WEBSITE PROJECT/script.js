// Roamify General Platform JS Controller

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initMobileNavigation();
  initAuthenticationObserver();
  initNewsletterValidation();
  initThemeToggler(); // Initialize universal light/dark toggler
});

/* ==========================================================================
   Toast Notification Builder
   ========================================================================== */
function showToast(message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  let icon = '<i class="fa-solid fa-circle-info"></i>';
  if (type === "success") icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === "error") icon = '<i class="fa-solid fa-circle-exclamation"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  // Animate out and clean
  setTimeout(() => {
    toast.style.animation = "slideIn 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// Expose globally
window.showToast = showToast;

/* ==========================================================================
   Navbar Scrolling Effect
   ========================================================================== */
function initNavbarScroll() {
  const header = document.querySelector("header");
  if (!header) return;

  const toggleScrolledClass = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", toggleScrolledClass);
  toggleScrolledClass(); // Run on initial load
}

/* ==========================================================================
   Mobile Nav Toggle
   ========================================================================== */
function initMobileNavigation() {
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const icon = mobileToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });

    // Close when clicking a nav link
    const navLinks = navMenu.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        const icon = mobileToggle.querySelector("i");
        if (icon) {
          icon.className = "fa-solid fa-bars";
        }
      });
    });
  }
}

/* ==========================================================================
   Firebase Auth Observer & Account Menu Renderer
   ========================================================================== */
function initAuthenticationObserver() {
  const authContainer = document.getElementById("nav-auth-container");
  if (!authContainer) return;

  if (typeof auth === "undefined" || !auth) {
    renderGuestAuth(authContainer);
    return;
  }

  auth.onAuthStateChanged(async (user) => {
    if (user) {
      try {
        let userProfile = await getUserProfile(user.uid);
        
        if (!userProfile) {
          userProfile = {
            name: user.displayName || "Traveler",
            email: user.email,
            profileImage: user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80"
          };
        }

        renderUserMenu(authContainer, userProfile);
        initLogoutTrigger();
      } catch (err) {
        console.error("Auth bar profile error:", err);
        const fallbackProfile = {
          name: user.displayName || "Traveler",
          email: user.email,
          profileImage: user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80"
        };
        renderUserMenu(authContainer, fallbackProfile);
        initLogoutTrigger();
      }
    } else {
      renderGuestAuth(authContainer);
    }
  });
}

function renderGuestAuth(container) {
  container.innerHTML = `
    <a href="auth.html" class="glow-btn" style="padding: 10px 22px; font-size: 0.9rem; border-radius: 30px;">
      <i class="fa-solid fa-right-to-bracket"></i> Sign In
    </a>
  `;
}

function renderUserMenu(container, profile) {
  const shortName = profile.name ? profile.name.split(" ")[0] : "Traveler";
  const avatarUrl = profile.profileImage || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80";

  // Check if current user is the administrator email
  const isAdmin = profile.email === "jamalkhan2844@gmail.com";
  const adminLinkHTML = isAdmin ? `
    <a href="admin.html" class="user-dropdown-item">
      <i class="fa-solid fa-lock-open" style="color: var(--accent);"></i> Admin Panel
    </a>
  ` : '';

  container.innerHTML = `
    <div class="user-menu-container">
      <button class="user-profile-btn" id="user-menu-btn">
        <img src="${avatarUrl}" class="user-avatar" alt="User Avatar">
        <span style="font-weight: 600; font-size: 0.85rem;">Hi, ${shortName}</span>
        <i class="fa-solid fa-chevron-down" style="font-size: 0.75rem; opacity: 0.7;"></i>
      </button>
      <div class="user-dropdown glass" id="user-dropdown-menu">
        <div class="user-dropdown-header">
          <div class="user-dropdown-name">${profile.name || "Traveler"}</div>
          <div class="user-dropdown-email">${profile.email || ""}</div>
        </div>
        ${adminLinkHTML}
        <a href="profile.html" class="user-dropdown-item">
          <i class="fa-solid fa-circle-user" style="color: var(--primary);"></i> My Profile
        </a>
        <a href="bookings.html" class="user-dropdown-item">
          <i class="fa-solid fa-suitcase" style="color: var(--secondary);"></i> My Bookings
        </a>
        <div id="logout-btn" class="user-dropdown-item logout">
          <i class="fa-solid fa-right-from-bracket"></i> Sign Out
        </div>
      </div>
    </div>
  `;

  // Menu Click Actions
  const btn = document.getElementById("user-menu-btn");
  const menu = document.getElementById("user-dropdown-menu");
  if (btn && menu) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("show");
    });
    
    document.addEventListener("click", () => {
      menu.classList.remove("show");
    });
  }
}

function initLogoutTrigger() {
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn && typeof auth !== "undefined") {
    logoutBtn.addEventListener("click", async () => {
      try {
        await auth.signOut();
        showToast("Signed out successfully.", "success");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1200);
      } catch (err) {
        showToast("Failed to sign out.", "error");
      }
    });
  }
}

/* ==========================================================================
   Newsletter Validation & Success
   ========================================================================== */
function initNewsletterValidation() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = form.querySelector(".newsletter-input");
    if (!emailInput) return;

    const email = emailInput.value.trim();
    if (!email) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }

    showToast("Thank you for subscribing! Keep an eye on your inbox.", "success");
    emailInput.value = "";
  });
}

/* ==========================================================================
   Theme Toggler (Floating Animated Sun/Moon Toggle)
   ========================================================================== */
function initThemeToggler() {
  // Check if toggle already exists
  if (document.getElementById("theme-toggle-floating")) return;

  // Create Floating Toggle Button
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "theme-toggle-floating";
  toggleBtn.className = "theme-toggle-floating";
  toggleBtn.setAttribute("aria-label", "Toggle theme");

  // Inner icon wrapper with sun and moon
  toggleBtn.innerHTML = `
    <span class="toggle-icon-wrap">
      <span class="icon-sun"><i class="fa-solid fa-sun"></i></span>
      <span class="icon-moon"><i class="fa-solid fa-moon"></i></span>
    </span>
  `;

  // Check LocalStorage for saved theme selection, default to Dark
  const savedTheme = localStorage.getItem("roamify_theme") || "dark";
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
  }

  // Append to body (fixed position, not navbar)
  document.body.appendChild(toggleBtn);

  // Toggle Event Listener with pulse animation
  toggleBtn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");

    // Trigger pulse ripple animation
    toggleBtn.classList.remove("pulse");
    void toggleBtn.offsetWidth; // Force reflow to restart animation
    toggleBtn.classList.add("pulse");

    if (isLight) {
      localStorage.setItem("roamify_theme", "light");
      showToast("Light theme enabled.", "success");
    } else {
      localStorage.setItem("roamify_theme", "dark");
      showToast("Dark theme enabled.", "success");
    }
  });
}
