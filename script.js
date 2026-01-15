document.addEventListener('DOMContentLoaded', function() {
    // 1. إخفاء/إظهار الأقسام عند النقر على الروابط في القائمة
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // منع السلوك الافتراضي للرابط

            const targetId = link.hash.substring(1);
            const targetSection = document.getElementById(targetId);

            // إخفاء جميع الأقسام الأخرى
            document.querySelectorAll('section').forEach(section => {
                section.style.display = 'none';
            });

            // إظهار القسم المستهدف
                targetSection.style.display = 'block';

            // تمركز الصفحة على القسم الجديد
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
            }
        });
    });

    // 2. تأثير التمرير بالماوس على الروابط مع تغيير لون الخلفية
    navLinks.forEach(link => {
        link.addEventListener('mouseover', function() {
            link.style.color = 'yellow';
            link.style.backgroundColor = '#444'; // تغيير لون الخلفية
        });

        link.addEventListener('mouseout', function() {
            link.style.color = '#fff';
            link.style.backgroundColor = '#444'; // استعادة لون الخلفية
        });
    });

    // 3. زر الرجوع إلى الأعلى مع تأثير انزلاق
    const scrollToTopButton = document.createElement('button');
    scrollToTopButton.textContent = 'إلى الأعلى';
    scrollToTopButton.style.position = 'fixed';
    scrollToTopButton.style.bottom = '20px';
    scrollToTopButton.style.right = '20px';
    scrollToTopButton.style.backgroundColor = '#333';
    scrollToTopButton.style.color = '#fff';
    scrollToTopButton.style.border = 'none';
    scrollToTopButton.style.padding = '10px 20px';
    scrollToTopButton.style.cursor = 'pointer';
    scrollToTopButton.style.borderRadius = '5px'; // حواف مدورة
    scrollToTopButton.style.transition = 'opacity 0.3s ease-in-out'; // تأثير انزلاق

    document.body.appendChild(scrollToTopButton);

    scrollToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. إضافة تأثير التحميل (Loading) أثناء تحميل الصفحة
    document.body.style.overflow = 'hidden'; // منع التمرير أثناء التحميل
    document.body.style.position = 'fixed'; // تثبيت الصفحة
    document.body.style.top = '0';
    document.body.style.left = '0';

    window.addEventListener('load', function() {
        document.body.style.overflow = 'auto'; // استعادة التمرير
        document.body.style.position = 'static'; // إزالة التثبيت
    });

    // 5. إضافة شريط تقدم بسيط (Progress Bar)
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.bottom = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '100%';
    progressBar.style.height = '5px';
    progressBar.style.backgroundColor = '#333';
    progressBar.style.zIndex = '1000';
    document.body.appendChild(progressBar);
});
function showImage() {
  const file = document.getElementById("img").files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => document.getElementById("out").src = e.target.result;
  reader.readAsDataURL(file);
}
const input = document.getElementById("imageInput");
const preview = document.getElementById("preview");

input.addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    preview.src = e.target.result;
    preview.style.display = "block";
  };
  reader.readAsDataURL(file);
});