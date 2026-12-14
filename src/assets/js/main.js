// // Yandex Metrika
// (function () {
//   const COUNTER_ID = "XXXXXXXX";
//   const STORAGE_KEY = "ym_consent_accepted";

//   // Load counter
//   function loadYandexMetrika() {
//     if (window.ym) return;

//     (function (m, e, t, r, i, k, a) {
//       m[i] =
//         m[i] ||
//         function () {
//           (m[i].a = m[i].a || []).push(arguments);
//         };
//       m[i].l = 1 * new Date();

//       for (let j = 0; j < document.scripts.length; j++) {
//         if (document.scripts[j].src === r) return;
//       }

//       k = e.createElement(t);
//       a = e.getElementsByTagName(t)[0];
//       k.async = 1;
//       k.src = r;
//       a.parentNode.insertBefore(k, a);
//     })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

//     window.ym(COUNTER_ID, "init", {
//       clickmap: true,
//       trackLinks: true,
//       accurateTrackBounce: true,
//     });
//   }

//   // Initialize after DOM is ready
//   function init() {
//     const banner = document.getElementById("cookie-banner");
//     const button = document.getElementById("cookie-accept");

//     // Check consent
//     if (localStorage.getItem(STORAGE_KEY) === "true") {
//       loadYandexMetrika();
//       return;
//     }

//     if (!banner || !button) return;

//     // Show banner
//     banner.classList.remove("hidden");

//     // Accept cookies
//     button.addEventListener("click", function () {
//       localStorage.setItem(STORAGE_KEY, "true");
//       banner.classList.add("hidden");

//       loadYandexMetrika();
//     });
//   }

//   if (document.readyState === "loading") {
//     document.addEventListener("DOMContentLoaded", init);
//   } else {
//     init();
//   }
// })();

// // Email obfuscation
// document.querySelectorAll(".js-email").forEach(function (el) {
//   const email = el.dataset.u + "@" + el.dataset.d;
//   el.innerHTML = "<strong>" + email + "</strong>";
// });

const backToTop = document.querySelector(".back-to-top");
const mobileMenu = document.querySelector(".mobile-menu");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 600);
  if (mobileMenu && window.matchMedia("(max-width: 700px)").matches) {
    mobileMenu.classList.toggle("is-stuck", window.scrollY > 40);
  }
});
