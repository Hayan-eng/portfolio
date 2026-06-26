
// انتظر حتى يتم تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    
    // اختيار العناصر
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    // تأكد من وجود العناصر
    if (!hamburger) {
        console.error('Error: Hamburger element not found!');
        return;
    }
    
    if (!navLinks) {
        console.error('Error: NavLinks element not found!');
        return;
    }

    console.log('✅ Hamburger found:', hamburger);
    console.log('✅ NavLinks found:', navLinks);

    // ===== عند الضغط على الـ Hamburger =====
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation(); // منع انتشار الحدث
        
        console.log('🟢 Hamburger clicked!');
        
        // تبديل الكلاسات
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        console.log('NavLinks active:', navLinks.classList.contains('active'));
        
        // منع تمرير الصفحة عند فتح القائمة
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // ===== إغلاق القائمة عند الضغط على أي رابط =====
    document.querySelectorAll('.nav-links li a').forEach(function(link) {
        link.addEventListener('click', function() {
            console.log('🔵 Link clicked, closing menu');
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // ===== إغلاق القائمة عند الضغط خارجها =====
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            if (navLinks.classList.contains('active')) {
                console.log('🔴 Clicked outside, closing menu');
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });

});

// ----------------------------------------------------------------------------------
window.onload = function() {
    const text = "   I builds and maintains the server-side technology, databases, APIs, and logic that power applications and websites.";
    const typingElement = document.getElementById("typing-text");
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typingElement.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeEffect, 30);
        }
    }

    typeEffect();
};

// -------------------------------------------------------------------


