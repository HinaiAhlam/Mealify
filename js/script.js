// الحصول على العناصر من الصفحة
const menuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.getElementById('navMenu');

// وظيفة عند الضغط على زر المنيو (☰)
if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', function(e) {
        e.preventDefault(); // منع السلوك الافتراضي للرابط
        navMenu.classList.toggle('active'); // إضافة أو حذف كلاس active
    });
}

// إغلاق القائمة تلقائياً عند الضغط على أي رابط بداخلها
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});