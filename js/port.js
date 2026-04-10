window.onload = function() {
    const text = "   I builds and maintains the server-side technology, databases, APIs, and logic that power applications and websites.";
    const typingElement = document.getElementById("typing-text");
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typingElement.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeEffect, 30); // السرعة (30 ميلي ثانية لكل حرف)
        }
    }

    typeEffect();
};


// ----------------------LOGO-------------------------

document.addEventListener("DOMContentLoaded", () => {
    // 1. تحديد صورة اللوغو بدقة
    const logo = document.querySelector('.logo img');

    if (logo) {
        // 2. إنشاء "الأنيميشن" برمجياً وإضافته للـ Head
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes verticalRotation {
                from { transform: rotateY(0deg); }
                to { transform: rotateY(360deg); }
            }
        `;
        document.head.appendChild(style);

        // 3. البدء بالدوران (دورة كاملة كل ثانيتين بشكل مستمر)
        logo.style.animation = "verticalRotation 2s linear infinite";

        // 4. ضبط مؤقت لإيقاف الحركة بعد 20 ثانية (20000 ميلي ثانية)
        setTimeout(() => {
            // إيقاف الأنيميشن
            logo.style.animation = "none";
            // إضافة لمسة اختيارية ليعود اللوغو لوضعه الطبيعي بسلاسة إذا توقف مائلاً
            logo.style.transition = "transform 0.5s ease";
            logo.style.transform = "rotateY(0deg)";
        }, 5000);
    }
});

