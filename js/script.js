/* ========================================
   BIRTHDAY LOVE - INTERACTIVE SCRIPTS
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initScrollAnimations();
    initLightbox();
    initDownloadFeature();
    setupPhotoDownload(); // Setup individual photo downloads
    initConfettiEffect();
    initSmoothTransitions();
    initParallaxEffect();
    initYearAnimations();
});

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger animation for gallery items
                if (entry.target.classList.contains('gallery-item')) {
                    const index = Array.from(entry.target.parentElement.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll(
        '.year-content, .year-photo-container, .polaroid, .gallery-item'
    );
    
    animateElements.forEach(el => observer.observe(el));
}

/* ========================================
   YEAR PAGE ANIMATIONS
   ======================================== */

function initYearAnimations() {
    // Add entrance animations for year pages
    const yearNumbers = document.querySelectorAll('.year-number');
    
    yearNumbers.forEach((num, index) => {
        num.style.opacity = '0';
        num.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            num.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            num.style.opacity = '1';
            num.style.transform = 'scale(1)';
        }, 300 + (index * 100));
    });
}

/* ========================================
   LIGHTBOX GALLERY
   ======================================== */

function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    if (!lightbox) return;
    
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => ({
        src: item.querySelector('img').src,
        caption: item.querySelector('.gallery-caption')?.textContent || ''
    }));

    // Open lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            lightboxImg.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        }, 50);
    }

    function closeLightbox() {
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }, 300);
    }

    function updateLightboxContent() {
        lightboxImg.src = images[currentIndex].src;
        lightboxCaption.textContent = images[currentIndex].caption;
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        animateImageChange();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        animateImageChange();
    }

    function animateImageChange() {
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            updateLightboxContent();
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'scale(1)';
        }, 200);
    }

    // Event listeners
    closeBtn?.addEventListener('click', closeLightbox);
    nextBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    prevBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
        }
    });

    // Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextImage();
            } else {
                prevImage();
            }
        }
    }
}

/* ========================================
   DOWNLOAD FEATURE
   ======================================== */

function initDownloadFeature() {
    const downloadBtn = document.querySelector('.download-btn');
    
    if (!downloadBtn) return;
    
    // Check if we're using file:// protocol
    const isFileProtocol = window.location.protocol === 'file:';
    
    if (isFileProtocol) {
        // Disable download all feature for file:// protocol
        downloadBtn.disabled = true;
        downloadBtn.style.opacity = '0.5';
        downloadBtn.style.cursor = 'not-allowed';
        downloadBtn.innerHTML = '📥 Gunakan Web Server';
        downloadBtn.title = '⚠️ PENTING: Buka file dengan http://localhost:8000\n\nLihat file SETUP.txt untuk instruksi lengkap.';
        
        downloadBtn.addEventListener('click', function() {
            showNotification(
                '⚠️ Download hanya bekerja dengan Web Server!\n\n' +
                'Jalankan: python -m http.server 8000\n' +
                'Akses: http://localhost:8000\n\n' +
                'Lihat file SETUP.txt untuk instruksi step-by-step.',
                'error'
            );
        });
        return;
    }
    
    downloadBtn.addEventListener('click', async function() {
        const galleryItems = document.querySelectorAll('.gallery-item img');
        
        if (galleryItems.length === 0) {
            showNotification('Tidak ada foto untuk diunduh', 'error');
            return;
        }
        
        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<span>⏳</span> Memproses...';
        this.disabled = true;
        
        try {
            // Create a zip file using JSZip
            const JSZip = await loadJSZip();
            const zip = new JSZip();
            const folder = zip.folder('Kenangan Kita');
            
            let downloadedCount = 0;
            
            for (let i = 0; i < galleryItems.length; i++) {
                const img = galleryItems[i];
                const imgUrl = img.src;
                
                try {
                    const response = await fetch(imgUrl);
                    const blob = await response.blob();
                    const extension = blob.type.split('/')[1] || 'jpg';
                    folder.file(`kenangan_${String(i + 1).padStart(2, '0')}.${extension}`, blob);
                    downloadedCount++;
                } catch (error) {
                    console.error(`Gagal mengunduh gambar ${i + 1}:`, error);
                }
            }
            
            if (downloadedCount > 0) {
                const content = await zip.generateAsync({ type: 'blob' });
                const downloadUrl = URL.createObjectURL(content);
                
                const link = document.createElement('a');
                link.href = downloadUrl;
                link.download = 'Kenangan_Ulang_Tahun.zip';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                URL.revokeObjectURL(downloadUrl);
                
                showNotification(`✨ ${downloadedCount} foto berhasil diunduh!`, 'success');
                createConfetti();
            } else {
                showNotification('Gagal mengunduh foto', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Terjadi kesalahan saat mengunduh', 'error');
        } finally {
            this.innerHTML = originalText;
            this.disabled = false;
        }
    });
    
    // Download individual photos - Setup event delegation for better reliability
    setupPhotoDownload();
}

function setupPhotoDownload() {
    // Use simple direct download method that works with file:// protocol
    document.addEventListener('click', function(e) {
        const downloadBtn = e.target.closest('.download-photo-btn');
        if (!downloadBtn) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        const imageUrl = downloadBtn.getAttribute('data-image');
        console.log('Download button clicked! Image URL:', imageUrl);
        
        if (!imageUrl) {
            console.error('No image URL found');
            showNotification('❌ URL gambar tidak ditemukan', 'error');
            return;
        }
        
        // Simple direct download using anchor tag
        downloadPhotoInline(imageUrl);
    }, true);
}

// Load JSZip library dynamically
function loadJSZip() {
    return new Promise((resolve, reject) => {
        if (window.JSZip) {
            resolve(window.JSZip);
            return;
        }
        
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
        script.onload = () => resolve(window.JSZip);
        script.onerror = () => reject(new Error('Gagal memuat JSZip'));
        document.head.appendChild(script);
    });
}

/* ========================================
   CONFETTI EFFECT
   ======================================== */

function initConfettiEffect() {
    // Create confetti on special moments
    const specialButtons = document.querySelectorAll('.btn-primary, .download-btn');
    
    specialButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (!this.classList.contains('download-btn')) {
                createConfetti();
            }
        });
    });
}

function createConfetti() {
    const colors = ['#ff6b8a', '#ffd700', '#d4a5ff', '#ff9a9e', '#fff', '#8b5cf6'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.opacity = Math.random() * 0.5 + 0.5;
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const duration = Math.random() * 3 + 2;
            const horizontalMovement = (Math.random() - 0.5) * 200;
            
            confetti.animate([
                { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
                { transform: `translate(${horizontalMovement}px, 100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }, i * 20);
    }
}

/* ========================================
   SMOOTH PAGE TRANSITIONS
   ======================================== */

function initSmoothTransitions() {
    // Add fade effect when navigating between pages
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && !href.startsWith('#') && !href.startsWith('http')) {
                e.preventDefault();
                
                // Fade out
                document.body.style.transition = 'opacity 0.4s ease';
                document.body.style.opacity = '0';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 400);
            }
        });
    });
    
    // Fade in on page load
    window.addEventListener('pageshow', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.6s ease';
            document.body.style.opacity = '1';
        }, 50);
    });
}

/* ========================================
   PARALLAX EFFECT
   ======================================== */

function initParallaxEffect() {
    const floatingElements = document.querySelectorAll('.floating-heart, .floating-star');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        floatingElements.forEach((el, index) => {
            const speed = 0.5 + (index % 3) * 0.2;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

/* ========================================
   NOTIFICATION SYSTEM
   ======================================== */

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✨' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <span class="notification-message">${message}</span>
    `;
    
    // Styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'linear-gradient(135deg, #3b82f6, #2563eb)'};
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        z-index: 9999;
        transform: translateX(150%);
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

/* ========================================
   HEART RAIN EFFECT
   ======================================== */

function createHeartRain() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: -50px;
        font-size: ${Math.random() * 20 + 15}px;
        pointer-events: none;
        z-index: 9998;
        opacity: 0.7;
    `;
    
    document.body.appendChild(heart);
    
    const duration = Math.random() * 3 + 2;
    
    heart.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 0.7 },
        { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration * 1000,
        easing: 'linear'
    }).onfinish = () => heart.remove();
}

// Create heart rain occasionally
setInterval(() => {
    if (Math.random() > 0.7) {
        createHeartRain();
    }
}, 2000);

/* ========================================
   TYPING EFFECT
   ======================================== */

function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Export functions for global access
window.BirthdayLove = {
    showNotification,
    createConfetti,
    createHeartRain,
    typeWriter,
    downloadPhotoInline
};

// Inline download function for direct onclick handlers
// Works with file:// protocol - no CORS issues
function downloadPhotoInline(imageUrl) {
    if (!imageUrl) {
        showNotification('❌ URL gambar tidak ditemukan', 'error');
        return;
    }
    
    try {
        console.log('Starting download for:', imageUrl);
        
        // Create a simple anchor element and trigger click
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = imageUrl.split('/').pop() || 'photo.jpg';
        link.style.display = 'none';
        
        // Append to body temporarily
        document.body.appendChild(link);
        console.log('Created link element with href:', link.href);
        
        // Trigger click
        link.click();
        console.log('Download link clicked');
        
        // Clean up
        setTimeout(() => {
            document.body.removeChild(link);
            console.log('Cleanup complete');
        }, 100);
        
        showNotification('✅ Foto berhasil diunduh!', 'success');
    } catch (error) {
        console.error('Download error:', error);
        showNotification('❌ Gagal mengunduh foto: ' + error.message, 'error');
    }
}
