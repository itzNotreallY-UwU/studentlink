// ========== DATA ==========
const linksData = [
    // Productivity & Focus
    {
        category: "Productivity & Focus",
        title: "Kairu App",
        description: "A simple system to help you focus and understand how you work",
        url: "https://kairu.app",
        icon: "fas fa-brain"
    },
    {
        category: "Productivity & Focus",
        title: "NotebookLM",
        description: "NotebookLM will summarize and make interesting connections between topics",
        url: "https://notebooklm.google",
        icon: "fas fa-book"
    },
    
    // Learning & Programming
    {
        category: "Learning & Programming",
        title: "W3Schools",
        description: "Learn to Code with interactive tutorials and references",
        url: "https://www.w3schools.com",
        icon: "fas fa-code"
    },
    {
        category: "Learning & Programming",
        title: "Programiz",
        description: "Learn programming for free with practical examples",
        url: "https://www.programiz.com",
        icon: "fas fa-laptop-code"
    },
    {
        category: "Learning & Programming",
        title: "DevDocs SQLite",
        description: "Comprehensive SQLite documentation and references",
        url: "https://devdocs.io/sqlite/",
        icon: "fas fa-database"
    },
    {
        category: "Learning & Programming",
        title: "Quackit",
        description: "Free web development tutorials and resources",
        url: "https://www.quackit.com",
        icon: "fas fa-globe"
    },
    {
        category: "Learning & Programming",
        title: "Newbiely",
        description: "Electronics and programming tutorials for beginners",
        url: "https://newbiely.com",
        icon: "fas fa-microchip"
    },
    
    // Certifications & Career
    {
        category: "Certifications & Career",
        title: "IBM SkillsBuild",
        description: "Free certificate programs - Search on Google for the latest link",
        url: "https://students-auth.skillsbuild.org/login?client_id=yl-internal-adopter&lang=en&learning_path=https:%2F%2Fstudents.yourlearning.ibm.com%2F%3Flang%3Den%26type%3Dstudent&redirect_uri=https:%2F%2Fstudents.yourlearning.ibm.com%2Foauth%2Fcallback&referer=students.yourlearning.ibm.com&response_type=code&scope=openid%20email&type=student",
        icon: "fas fa-certificate"
    },
    {
        category: "Certifications & Career",
        title: "Credly Dashboard",
        description: "Level up your career with digital badges and credentials",
        url: "https://www.credly.com/earner/dashboard",
        icon: "fas fa-award"
    },
    {
        category: "Certifications & Career",
        title: "IBM SkillsBuild Badge Upload",
        description: "Submit your IBM badges for verification",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSc6WcZMhe2Atxpa3Ft8Zr3DUgMCcRqd4IlYlOcrUQ1oRSqWeg/viewform",
        icon: "fas fa-upload"
    },
    
    // Academic Tools
    {
        category: "Academic Tools",
        title: "ProCalc Poly Calculator",
        description: "Scientific calculator for polytechnic students",
        url: "https://sites.google.com/view/procalcpoly/calculator",
        icon: "fas fa-calculator"
    },
    {
        category: "Academic Tools",
        title: "Semakan Jadual Peperiksaan PBU",
        description: "Check your examination schedule online",
        url: "https://sites.google.com/view/semakanjadualpeperiksaanpbu/",
        icon: "fas fa-calendar-check"
    },
    {
        category: "Academic Tools",
        title: "Scopus",
        description: "Academic research database and citation tool",
        url: "https://www.scopus.com/pages/home",
        icon: "fas fa-search"
    },
    
    // Study Groups
    {
        category: "Study Groups",
        title: "YPT Gentlemates Study Group",
        description: "Join us at YPT. Let's study hard together! Group: Gentlemates",
        url: "https://link.yeolpumta.com/P3R5cGU9Z3JvdXBJbnZpdGUmaWQ9NTc2NjMyMA==",
        icon: "fas fa-users"
    },
    
    // Language & Reference
    {
        category: "Language & Reference",
        title: "LearnEnglish British Council",
        description: "Free English learning resources and practice",
        url: "https://learnenglish.britishcouncil.org",
        icon: "fas fa-language"
    },
    {
        category: "Language & Reference",
        title: "Urban Dictionary",
        description: "Modern slang dictionary and cultural reference",
        url: "https://www.urbandictionary.com",
        icon: "fas fa-book-open"
    },
    {
        category: "Language & Reference",
        title: "PRPM DBP",
        description: "Official Malay language reference and dictionary",
        url: "https://prpm.dbp.gov.my",
        icon: "fas fa-bookmark"
    },
    {
        category: "Language & Reference",
        title: "Risalah Online",
        description: "Islamic resources and reference materials",
        url: "https://risalahonline.com/ms",
        icon: "fas fa-mosque"
    },
    {
        category: "Language & Reference",
        title: "Thesaurus.com",
        description: "Comprehensive thesaurus and synonym finder",
        url: "https://www.thesaurus.com",
        icon: "fas fa-font"
    },
    
    // Security & Tools
    {
        category: "Security & Utilities",
        title: "VirusTotal",
        description: "Analyze suspicious files, domains, IPs and URLs to detect malware",
        url: "https://www.virustotal.com/gui/home/upload",
        icon: "fas fa-shield-virus"
    },
    {
        category: "Security & Utilities",
        title: "PDFSimpli Transcribe",
        description: "Turn audio to caption and edit videos easily",
        url: "https://pdfsimpli.com/lp/transcribe-audio/",
        icon: "fas fa-file-audio"
    },
    {
        category: "Security & Utilities",
        title: "PDF24 Compress PDF",
        description: "Compress PDF files online for free",
        url: "https://tools.pdf24.org/en/compress-pdf#s=1774922882407",
        icon: "fas fa-file-pdf"
    },
    
    // Design Resources
    {
        category: "Design Resources",
        title: "Flaticon",
        description: "Free vector icons and stickers for your projects",
        url: "https://www.flaticon.com",
        icon: "fas fa-icons"
    },
    {
        category: "Design Resources",
        title: "Unsplash",
        description: "Free high-resolution photos for commercial use",
        url: "https://unsplash.com",
        icon: "fas fa-image"
    },
    {
        category: "Design Resources",
        title: "Google Fonts",
        description: "Free web fonts for your projects",
        url: "https://fonts.google.com",
        icon: "fas fa-font"
    }
];

// ========== CORE FUNCTIONS ==========
// Sort categories alphabetically
function getCategories() {
    const categories = [...new Set(linksData.map(link => link.category))];
    return categories.sort();
}

// Render all links grouped by category
function renderLinks(filter = '') {
    const container = document.getElementById('links-container');
    const categories = getCategories();
    
    container.innerHTML = '';
    
    categories.forEach(category => {
        const categoryLinks = linksData.filter(link => 
            link.category === category && 
            (link.title.toLowerCase().includes(filter.toLowerCase()) || 
             link.description.toLowerCase().includes(filter.toLowerCase()))
        );
        
        if (categoryLinks.length > 0) {
            const categorySection = document.createElement('div');
            categorySection.className = 'category-section';
            
            const categoryTitle = document.createElement('h2');
            categoryTitle.className = 'category-title';
            categoryTitle.innerHTML = `<i class="fas fa-folder"></i> ${category}`;
            categorySection.appendChild(categoryTitle);
            
            const linksGrid = document.createElement('div');
            linksGrid.className = 'links-grid';
            
            categoryLinks.forEach(link => {
                const linkCard = document.createElement('div');
                linkCard.className = 'link-card';
                linkCard.innerHTML = `
                    <h3><i class="${link.icon}"></i> ${link.title}</h3>
                    <p class="link-description">${link.description}</p>
                    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="link-button">
                        <i class="fas fa-external-link-alt"></i> Open Link
                    </a>
                `;
                linksGrid.appendChild(linkCard);
            });
            
            categorySection.appendChild(linksGrid);
            container.appendChild(categorySection);
        }
    });
    
    // Update about page stats
    document.getElementById('total-links').textContent = linksData.length;
    document.getElementById('total-categories').textContent = categories.length;
}

// Page Navigation with auto scroll to top
function navigateTo(pageName) {
    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(`${pageName}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Close mobile menu
    document.querySelector('.nav-menu').classList.remove('active');
    document.querySelector('.hamburger').classList.remove('active');
    
    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========== TOAST NOTIFICATION ==========
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========== BACK TO TOP BUTTON ==========
function handleBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    // Scroll to top when clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== ANALYTICS ==========
function getDeviceType() {
    const ua = navigator.userAgent;
    if (/tablet|ipad|playbook|silk/i.test(ua)) {
        return 'tablet';
    }
    if (/mobi|android|iphone|ipod|blackberry|opera mini|iemobile/i.test(ua)) {
        return 'phone';
    }
    return 'desktop';
}

function getOS() {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) return 'android';
    if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
    if (/windows/i.test(ua)) return 'windows';
    if (/macintosh|mac os x/i.test(ua)) return 'macos';
    if (/linux/i.test(ua)) return 'linux';
    return 'other';
}

function updateAnalytics() {
    // Get or initialize analytics data
    let analytics = JSON.parse(localStorage.getItem('studentHubAnalytics')) || {
        visits: {
            today: { count: 0, date: new Date().toDateString() },
            week: { count: 0, week: getWeekNumber() },
            month: { count: 0, month: new Date().getMonth() },
            year: { count: 0, year: new Date().getFullYear() },
            annual: 0
        },
        devices: { phone: 0, tablet: 0, desktop: 0 },
        os: { android: 0, ios: 0, windows: 0, macos: 0, linux: 0, other: 0 }
    };
    
    const now = new Date();
    const today = now.toDateString();
    const currentWeek = getWeekNumber();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    // Reset today if new day
    if (analytics.visits.today.date !== today) {
        analytics.visits.today = { count: 1, date: today };
    } else {
        analytics.visits.today.count++;
    }
    
    // Reset week if new week
    if (analytics.visits.week.week !== currentWeek) {
        analytics.visits.week = { count: 1, week: currentWeek };
    } else {
        analytics.visits.week.count++;
    }
    
    // Reset month if new month
    if (analytics.visits.month.month !== currentMonth) {
        analytics.visits.month = { count: 1, month: currentMonth };
    } else {
        analytics.visits.month.count++;
    }
    
    // Reset year if new year
    if (analytics.visits.year.year !== currentYear) {
        analytics.visits.year = { count: 1, year: currentYear };
    } else {
        analytics.visits.year.count++;
    }
    
    // Annual (all time)
    analytics.visits.annual++;
    
    // Device tracking
    const device = getDeviceType();
    analytics.devices[device]++;
    
    // OS tracking
    const os = getOS();
    analytics.os[os]++;
    
    // Save analytics
    localStorage.setItem('studentHubAnalytics', JSON.stringify(analytics));
    
    // Update display
    updateAnalyticsDisplay(analytics);
}

function getWeekNumber() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now - start;
    return Math.floor(diff / (7 * 24 * 60 * 60 * 1000));
}

function updateAnalyticsDisplay(analytics) {
    // Time-based stats
    document.getElementById('visits-today').textContent = analytics.visits.today.count;
    document.getElementById('visits-week').textContent = analytics.visits.week.count;
    document.getElementById('visits-month').textContent = analytics.visits.month.count;
    document.getElementById('visits-year').textContent = analytics.visits.year.count;
    document.getElementById('visits-annual').textContent = analytics.visits.annual;
    
    // Device stats
    document.getElementById('device-phone').textContent = analytics.devices.phone;
    document.getElementById('device-tablet').textContent = analytics.devices.tablet;
    document.getElementById('device-desktop').textContent = analytics.devices.desktop;
    
    // OS stats
    document.getElementById('os-android').textContent = analytics.os.android;
    document.getElementById('os-ios').textContent = analytics.os.ios;
    document.getElementById('os-windows').textContent = analytics.os.windows;
    document.getElementById('os-macos').textContent = analytics.os.macos;
    document.getElementById('os-linux').textContent = analytics.os.linux;
    
    // About page visitor count
    document.getElementById('total-visitors').textContent = analytics.visits.annual;
}

// ========== SHARE FUNCTION ==========
function shareWebsite() {
    const websiteUrl = window.location.href;
    
    // Try Web Share API first
    if (navigator.share) {
        navigator.share({
            title: 'Student Hub - BudakPBU',
            text: 'Check out this awesome student resource hub! Sharing is caring! 📚',
            url: websiteUrl
        }).then(() => {
            showToast('Thanks for sharing! 💙');
        }).catch((error) => {
            // If user cancels share, still copy to clipboard
            copyToClipboard(websiteUrl);
        });
    } else {
        // Fallback: copy to clipboard
        copyToClipboard(websiteUrl);
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('✅ Link copied to clipboard! Sharing is caring!');
        }).catch(() => {
            // Ultimate fallback
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showToast('✅ Link copied to clipboard! Sharing is caring!');
    } catch (err) {
        showToast('❌ Failed to copy. Please copy manually.');
    }
    
    document.body.removeChild(textarea);
}

// ========== EVENT LISTENERS ==========
document.addEventListener('DOMContentLoaded', () => {
    // Set current year
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Initial render
    renderLinks();
    
    // Update analytics
    updateAnalytics();
    
    // Initialize back to top button
    handleBackToTop();
    
    // Navigation clicks - for nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateTo(page);
        });
    });
    
    // Navigation click - for brand/logo
    document.querySelector('.brand-link').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('main');
    });
    
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        renderLinks(e.target.value);
    });
    
    // Share button
    document.getElementById('shareButton').addEventListener('click', shareWebsite);
    
    // Mobile menu toggle
    document.querySelector('.hamburger').addEventListener('click', () => {
        document.querySelector('.hamburger').classList.toggle('active');
        document.querySelector('.nav-menu').classList.toggle('active');
    });
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelector('.nav-menu').classList.remove('active');
            document.querySelector('.hamburger').classList.remove('active');
        });
    });
    
    // Keyboard shortcut for back to top
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Home' && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});