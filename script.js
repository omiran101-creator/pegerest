// ✅ تغيير نص الرابط عند تمرير الماوس
function changeText() {
  const hoverElement = document.getElementById("hoverText");
  if (hoverElement) {
    hoverElement.innerHTML = "دخول";
  }
}

function resetText() {
  const hoverElement = document.getElementById("hoverText");
  if (hoverElement) {
    hoverElement.innerHTML = "ابدأ التعلم الآن";
  }
}

// ✅ تحديث التاريخ والوقت كل ثانية
function updateDateTime() {
  const dtElement = document.getElementById("datetime");
  if (dtElement) {
    const now = new Date();
    const options = {
      weekday: 'long', year: 'numeric', month: 'long',
      day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'
    };
    dtElement.textContent = now.toLocaleString('ar-EG', options);
  }
}

// ✅ زر العودة للأعلى
function setupBackToTop() {
  const btn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ✅ تنقل سلس لجميع الروابط داخل الصفحة
function smoothScrollSetup() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// ✅ تفعيل الوظائف بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  const hoverElement = document.getElementById("hoverText");

  if (hoverElement) {
    hoverElement.addEventListener("mouseover", changeText);
    hoverElement.addEventListener("mouseout", resetText);
  }

  setupBackToTop();
  smoothScrollSetup();
  updateDateTime();
  setInterval(updateDateTime, 1000); // تحديث التاريخ والوقت كل ثانية
});


// تغيير لون الزر

function changeColor() {
    const button = document.getElementById("myButton");

    // حفظ اللون الأصلي (اختياري)
    const originalColor = button.style.backgroundColor;

    // تغيير اللون
    button.style.backgroundColor = "green";
    button.style.color = "white";

    // بعد 500 مللي ثانية (نصف ثانية)، يرجع اللون
    setTimeout(() => {
        button.style.backgroundColor = originalColor || "";
        button.style.color = "";
    }, 500);
}

  function changeText() {
    document.getElementById("hoverText").innerHTML = "تسجيل";
  }

  function resetText() {
    document.getElementById("hoverText");
  }


  function changeText() {
    document.getElementById("hoverText").innerHTML = "دخول";
  }

  function resetText() {
    document.getElementById("hoverText");
  }