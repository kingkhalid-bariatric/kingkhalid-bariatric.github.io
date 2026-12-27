// بوابة خفيفة ضد الإزعاج الآلي: زر بدء الاستبيان يفعّل بعد 3 ثوانٍ.
// النموذج نفسه خارجي (Google Forms) ولا يقبل CAPTCHA؛ هذه البوابة
// تقلل النقرات الآلية السريعة فقط ولا تطلب أي بيانات أو تسجيل دخول.
(function () {
  var btn = document.getElementById('survey-start');
  if (!btn) return;
  var href = btn.getAttribute('href');
  var left = 3;
  btn.removeAttribute('href');
  btn.setAttribute('aria-disabled', 'true');
  btn.style.opacity = '0.6';
  btn.style.pointerEvents = 'none';
  var label = btn.textContent;
  btn.textContent = 'بدء الاستبيان (' + left + ')';
  var timer = setInterval(function () {
    left--;
    if (left <= 0) {
      clearInterval(timer);
      btn.setAttribute('href', href);
      btn.removeAttribute('aria-disabled');
      btn.style.opacity = '';
      btn.style.pointerEvents = '';
      btn.textContent = label;
    } else {
      btn.textContent = 'بدء الاستبيان (' + left + ')';
    }
  }, 1000);
})();
