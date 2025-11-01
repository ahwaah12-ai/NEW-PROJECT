document.addEventListener('DOMContentLoaded', () => {
  // الإيميل اللي الرسائل هتتبعت عليه
  const targetEmail = 'ah.wa.ah12@gmail.com';

  const form = document.querySelector('.section2 form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // ناخد البيانات من الفورم
      const name = form.querySelector('input[placeholder="Full Name"]').value.trim();
      const email = form.querySelector('input[placeholder="Email Adress"]').value.trim();
      const subjectInput = form.querySelector('input[placeholder="Subject"]').value.trim();
      const message = form.querySelector('textarea').value.trim();

      // نجهز عنوان الإيميل ونصه
      const subject = subjectInput || `رسالة جديدة من ${name || 'زائر'}`;
      const body =
        `الاسم: ${name || 'غير محدد'}%0D%0A` +
        `الإيميل: ${email || 'غير محدد'}%0D%0A%0D%0A` +
        `الرسالة:%0D%0A${message || '---'}`;

      // نكوّن رابط mailto النهائي
      const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;

      // نفتح البريد الافتراضي للمستخدم
      window.location.href = mailto;

      // (اختياري) نمسح الحقول بعد الإرسال
      form.reset();
    });
  }
});
