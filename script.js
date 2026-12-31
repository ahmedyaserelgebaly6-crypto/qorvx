/* ============================================================
   QORVX — landing page script
   ------------------------------------------------------------
   ⚙️  الإعدادات كلها هنا. مفيش أسعار في الصفحة، الأسعار بتظهر
       جوه البوت نفسه.
   ============================================================ */

const QORVX_CONFIG = {
  // رابط الموقع النهائي (من غير / في الآخر)، بيُستخدم في canonical و og:url
  siteUrl: "https://ahmedyaserelgebaly6-crypto.github.io/qorvx",

  botUrl: "https://t.me/QORVXbot",
  contactUrl: "https://t.me/v_o_n_t"
};

/* ============================================================
   من هنا لتحت مفيش حاجة محتاجة تعديل
   ============================================================ */

(function () {
  "use strict";

  var C = QORVX_CONFIG;

  /* ---------- canonical + og:url من الإعدادات ---------- */
  if (C.siteUrl) {
    var base = C.siteUrl.replace(/\/+$/, "");
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", base + "/");
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", base + "/");
  }

  /* ---------- سنة الحقوق ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- قائمة الموبايل ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");

  if (toggle && nav) {
    var closeNav = function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- ظل الهيدر عند التمرير ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- ربط الأقسام الاختيارية بلينكاتها ---------- */
  var syncLinks = function (key, section) {
    var visible = section && !section.hidden;
    document.querySelectorAll('[data-dep="' + key + '"]').forEach(function (el) {
      el.hidden = !visible;
    });
  };

  /* ---------- لقطات البوت: القسم كله بيظهر لما تتحط صور حقيقية ---------- */
  var shotsSection = document.getElementById("shots");
  if (shotsSection) {
    var shots = Array.prototype.slice.call(shotsSection.querySelectorAll(".shot"));
    var shown = 0;

    shots.forEach(function (shot) {
      var img = shot.querySelector("img");
      if (!img) return;

      var probe = new Image();
      probe.onload = function () {
        shot.classList.add("is-loaded");
        shown += 1;
        shotsSection.hidden = false;
        shotsSection.querySelector(".shots").setAttribute("data-count", String(shown));
        syncLinks("shots", shotsSection);
      };
      probe.onerror = function () {
        shot.hidden = true;
      };
      probe.src = img.getAttribute("src");
    });
  }
  syncLinks("shots", shotsSection);

  /* ---------- الفيديو: القسم بيظهر لما يبقى فيه ملف أو لينك ---------- */
  var frame = document.getElementById("videoFrame");
  var videoSection = document.getElementById("video");
  if (frame && videoSection) {
    var playBtn = document.getElementById("videoPlay");
    var videoSrc = (frame.getAttribute("data-video-src") || "").trim();
    var embedSrc = (frame.getAttribute("data-video-embed") || "").trim();
    var poster = frame.getAttribute("data-poster") || "";

    var toEmbed = function (url) {
      var m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
      if (m) return "https://www.youtube.com/embed/" + m[1];
      return url;
    };

    if (videoSrc) {
      var video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (poster) video.poster = poster;
      var source = document.createElement("source");
      source.src = videoSrc;
      source.type = videoSrc.endsWith(".webm") ? "video/webm" : "video/mp4";
      video.appendChild(source);
      frame.appendChild(video);
      frame.classList.add("has-video");
      if (playBtn) playBtn.remove();
      videoSection.hidden = false;
    } else if (embedSrc) {
      var iframe = document.createElement("iframe");
      iframe.src = toEmbed(embedSrc);
      iframe.title = "فيديو توضيحي لبوت QORVX";
      iframe.loading = "lazy";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      frame.classList.add("has-video");
      if (playBtn) playBtn.remove();
      videoSection.hidden = false;
    }
  }
  syncLinks("video", videoSection);
})();
