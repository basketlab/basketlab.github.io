/* BasketLab v1.0 · Pengendali pemutar animasi 2D yang dapat dipakai ulang */
(function (root) {
  "use strict";

  function createPlayer(options) {
    var techId = options.techId;
    var phases = options.phases;
    var sceneEl = options.sceneEl;
    var badgeEl = options.badgeEl;
    var cueLabelEl = options.cueLabelEl;
    var cueTextEl = options.cueTextEl;
    var announceEl = options.announceEl;
    var prevBtn = options.prevBtn;
    var playBtn = options.playBtn;
    var nextBtn = options.nextBtn;
    var againBtn = options.againBtn;
    var speedBtn = options.speedBtn;
    var stepBtns = options.stepBtns || [];
    var UI = root.BasketLab.UI;
    var Pose = root.BasketLab.Pose;

    var reducedMotionQuery = root.matchMedia ? root.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var position = 0; // 0..3
    var speed = 1; // 1 atau 0.5
    var playing = false;
    var rafId = 0;
    var timerId = 0;
    var lastTime = 0;
    var lastUiPhase = -1;
    var lastUiPlaying = null;

    function isReducedMotion() {
      return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    }

    function stopTimers() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timerId) {
        clearTimeout(timerId);
        timerId = 0;
      }
    }

    function renderFrame(forceAnnounce) {
      var reduced = isReducedMotion();
      var phase = Math.min(3, Math.round(position));
      var drawT = reduced ? phase : position;

      sceneEl.innerHTML = Pose.renderSvg(techId, drawT);

      if (forceAnnounce || lastUiPhase !== phase || lastUiPlaying !== playing) {
        var phaseChanged = lastUiPhase !== phase;
        lastUiPhase = phase;
        lastUiPlaying = playing;

        var phaseObj = phases[phase];
        if (badgeEl) {
          badgeEl.textContent = "FASE 0" + (phase + 1) + " / 04 · " + phaseObj.nama.toUpperCase();
        }
        if (cueLabelEl) {
          cueLabelEl.textContent = "Fase " + (phase + 1) + " · " + phaseObj.nama;
        }
        if (cueTextEl) {
          cueTextEl.textContent = phaseObj.petunjuk;
        }

        stepBtns.forEach(function (btn, idx) {
          btn.setAttribute("aria-pressed", String(idx === phase));
        });

        if (prevBtn) prevBtn.disabled = phase === 0;
        if (nextBtn) nextBtn.disabled = phase === 3;
        if (playBtn) {
          playBtn.innerHTML = playing ? UI.icon("pause") + "Jeda" : UI.icon("play") + "Putar";
          playBtn.setAttribute("aria-label", playing ? "Jeda animasi" : "Putar animasi");
          playBtn.setAttribute("aria-pressed", String(playing));
        }

        if (announceEl && (forceAnnounce || phaseChanged)) {
          announceEl.textContent = "Fase " + (phase + 1) + " dari 4: " + phaseObj.nama + ". " + phaseObj.petunjuk;
        }
      }
    }

    function pause() {
      stopTimers();
      playing = false;
      renderFrame(false);
    }

    function seek(targetPosition, shouldAnnounce) {
      stopTimers();
      playing = false;
      position = Math.max(0, Math.min(3, targetPosition));
      renderFrame(Boolean(shouldAnnounce));
    }

    function tickReduced() {
      if (!playing) return;
      var nextPhase = Math.round(position) + 1;
      if (nextPhase > 3) {
        playing = false;
        position = 3;
        renderFrame(true);
        return;
      }
      position = nextPhase;
      renderFrame(true);
      if (position < 3) {
        timerId = setTimeout(tickReduced, Math.round(900 / speed));
      } else {
        playing = false;
        renderFrame(false);
      }
    }

    function tickSmooth(now) {
      if (!playing) return;
      var dt = Math.max(0, now - lastTime);
      lastTime = now;
      // 1 fase ≈ 1.3 detik pada 1× (total ~3.9 detik per siklus penuh)
      position = Math.min(3, position + (dt / 1300) * speed);
      if (position >= 3) {
        playing = false;
        renderFrame(false);
        return;
      }
      renderFrame(false);
      rafId = requestAnimationFrame(tickSmooth);
    }

    function play() {
      stopTimers();
      if (position >= 3) {
        position = 0;
      }
      playing = true;
      renderFrame(false);

      if (isReducedMotion()) {
        timerId = setTimeout(tickReduced, Math.round(900 / speed));
      } else {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tickSmooth);
      }
    }

    function togglePlay() {
      if (playing) {
        pause();
      } else {
        play();
      }
    }

    function toggleSpeed() {
      speed = speed === 1 ? 0.5 : 1;
      if (speedBtn) {
        speedBtn.textContent = speed === 1 ? "1×" : "0,5×";
        speedBtn.setAttribute("aria-pressed", String(speed === 0.5));
        speedBtn.setAttribute("aria-label", speed === 1 ? "Kecepatan normal 1 kali. Tekan untuk melambatkan." : "Kecepatan lambat setengah kali. Tekan untuk normal.");
      }
      if (announceEl) {
        announceEl.textContent = speed === 1 ? "Kecepatan diubah menjadi normal 1 kali." : "Kecepatan diubah menjadi lambat 0,5 kali.";
      }
      // Jangan atur ulang posisi atau fase saat mengubah kecepatan!
      if (playing && isReducedMotion()) {
        clearTimeout(timerId);
        timerId = setTimeout(tickReduced, Math.round(900 / speed));
      }
    }

    if (playBtn) playBtn.addEventListener("click", togglePlay);
    if (prevBtn) prevBtn.addEventListener("click", function () { seek(Math.round(position) - 1, true); });
    if (nextBtn) nextBtn.addEventListener("click", function () { seek(Math.round(position) + 1, true); });
    if (againBtn) {
      againBtn.addEventListener("click", function () {
        seek(0, false);
        play();
      });
    }
    if (speedBtn) speedBtn.addEventListener("click", toggleSpeed);

    stepBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        seek(idx, true);
      });
    });

    if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", function () {
        if (playing) {
          play();
        } else {
          renderFrame(false);
        }
      });
    }

    // Awal selalu diam pada posisi 0 (Fase 1)
    renderFrame(false);

    return {
      play: play,
      pause: pause,
      seek: seek,
      jumpToPhase: function (idx) { seek(idx, true); },
      getState: function () {
        return {
          position: position,
          phase: Math.min(3, Math.round(position)),
          speed: speed,
          playing: playing,
          reducedMotion: isReducedMotion(),
          metrics: Pose.getMetrics(techId, isReducedMotion() ? Math.min(3, Math.round(position)) : position)
        };
      },
      destroy: stopTimers
    };
  }

  root.BasketLab = root.BasketLab || {};
  root.BasketLab.Player = {
    createPlayer: createPlayer
  };
})(window);

