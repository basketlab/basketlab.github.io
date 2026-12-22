/* BasketLab v1.0 · Penyimpanan progres lokal aman dengan fallback sesi */
(function (root) {
  "use strict";

  var KEY = "basketlab:v1";
  var VALID_MODULES = ["dribbling", "passing", "shooting"];
  var VALID_MODES = ["amati", "perlahan", "target"];
  var VALID_PRACTICE_STATUS = ["pengamatan", "mencoba", "tercapai"];

  var memoryState = createDefaultState();
  var storageAvailable = true;
  var storageNotice = "";

  function createDefaultState() {
    return {
      version: 1,
      lastModule: null,
      completed: [],
      practice: {},
      quiz: null
    };
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return null;
    }
    if (raw.version !== 1) {
      return null;
    }

    var state = createDefaultState();

    if (typeof raw.lastModule === "string" && VALID_MODULES.indexOf(raw.lastModule) >= 0) {
      state.lastModule = raw.lastModule;
    }

    if (Array.isArray(raw.completed)) {
      var seen = {};
      raw.completed.forEach(function (id) {
        if (typeof id === "string" && VALID_MODULES.indexOf(id) >= 0 && !seen[id]) {
          seen[id] = true;
          state.completed.push(id);
        }
      });
    }

    if (raw.practice && typeof raw.practice === "object" && !Array.isArray(raw.practice)) {
      VALID_MODULES.forEach(function (id) {
        var entry = raw.practice[id];
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
          return;
        }
        var clean = {};
        if (VALID_MODES.indexOf(entry.mode) >= 0) {
          clean.mode = entry.mode;
        }
        if (Number.isInteger(entry.count) && entry.count >= 0 && entry.count <= 5) {
          clean.count = entry.count;
        } else {
          clean.count = null;
        }
        if (Array.isArray(entry.checks) && entry.checks.length === 3) {
          clean.checks = entry.checks.map(Boolean);
        } else {
          clean.checks = [false, false, false];
        }
        if (VALID_PRACTICE_STATUS.indexOf(entry.status) >= 0) {
          clean.status = entry.status;
        } else {
          clean.status = null;
        }
        if (Number.isInteger(entry.reflectionPhase) && entry.reflectionPhase >= 0 && entry.reflectionPhase <= 3) {
          clean.reflectionPhase = entry.reflectionPhase;
        } else {
          clean.reflectionPhase = null;
        }
        if (typeof entry.updatedAt === "string") {
          clean.updatedAt = entry.updatedAt;
        }
        state.practice[id] = clean;
      });
    }

    if (raw.quiz && typeof raw.quiz === "object" && !Array.isArray(raw.quiz)) {
      var score = raw.quiz.score;
      var correct = raw.quiz.correct;
      var total = raw.quiz.total;
      if (
        Number.isInteger(score) && score >= 0 && score <= 100 &&
        Number.isInteger(correct) && correct >= 0 && correct <= 10 &&
        Number.isInteger(total) && total === 10
      ) {
        state.quiz = {
          score: score,
          correct: correct,
          total: total,
          missedTopics: Array.isArray(raw.quiz.missedTopics)
            ? raw.quiz.missedTopics.filter(function (x) { return typeof x === "string"; })
            : [],
          updatedAt: typeof raw.quiz.updatedAt === "string" ? raw.quiz.updatedAt : new Date().toISOString()
        };
      }
    }

    return state;
  }

  function load() {
    var rawText;
    try {
      rawText = root.localStorage.getItem(KEY);
      storageAvailable = true;
    } catch (err) {
      storageAvailable = false;
      storageNotice = "Penyimpanan perangkat tidak tersedia atau diblokir. Progres hanya disimpan sementara selama tab ini terbuka.";
      return memoryState;
    }

    if (rawText === null) {
      return memoryState;
    }

    try {
      var parsed = JSON.parse(rawText);
      var clean = sanitizeState(parsed);
      if (!clean) {
        storageNotice = "Data progres sebelumnya rusak atau tidak sesuai format. Progres dimulai ulang menggunakan memori sesi.";
        memoryState = createDefaultState();
        return memoryState;
      }
      memoryState = clean;
      return memoryState;
    } catch (err) {
      storageNotice = "Data progres sebelumnya tidak bisa dibaca. Progres dimulai ulang menggunakan memori sesi.";
      memoryState = createDefaultState();
      return memoryState;
    }
  }

  function persist() {
    if (!storageAvailable) {
      return false;
    }
    try {
      root.localStorage.setItem(KEY, JSON.stringify(memoryState));
      return true;
    } catch (err) {
      storageAvailable = false;
      storageNotice = "Perubahan tidak dapat disimpan ke perangkat ini. Progres sementara aktif di sesi ini.";
      return false;
    }
  }

  load();

  function setLastModule(id) {
    if (VALID_MODULES.indexOf(id) < 0) return;
    memoryState.lastModule = id;
    persist();
  }

  function getLastModule() {
    return memoryState.lastModule;
  }

  function isCompleted(id) {
    return memoryState.completed.indexOf(id) >= 0;
  }

  function toggleCompleted(id) {
    if (VALID_MODULES.indexOf(id) < 0) return false;
    var idx = memoryState.completed.indexOf(id);
    if (idx >= 0) {
      memoryState.completed.splice(idx, 1);
      persist();
      return false;
    }
    memoryState.completed.push(id);
    persist();
    return true;
  }

  function getCompletedCount() {
    return memoryState.completed.length;
  }

  function getCompletedList() {
    return memoryState.completed.slice();
  }

  function getPractice(id) {
    if (VALID_MODULES.indexOf(id) < 0) return null;
    var entry = memoryState.practice[id];
    if (!entry) return null;
    return {
      mode: entry.mode || null,
      count: typeof entry.count === "number" ? entry.count : null,
      checks: Array.isArray(entry.checks) ? entry.checks.slice() : [false, false, false],
      status: entry.status || null,
      reflectionPhase: typeof entry.reflectionPhase === "number" ? entry.reflectionPhase : null,
      updatedAt: entry.updatedAt || null
    };
  }

  function savePractice(id, payload) {
    if (VALID_MODULES.indexOf(id) < 0) return null;
    var current = getPractice(id) || {
      mode: null,
      count: null,
      checks: [false, false, false],
      status: null,
      reflectionPhase: null
    };

    var mode = VALID_MODES.indexOf(payload.mode) >= 0 ? payload.mode : current.mode;
    var count = payload.count === null || payload.count === undefined ? null : payload.count;
    var checks = Array.isArray(payload.checks) && payload.checks.length === 3
      ? payload.checks.map(Boolean)
      : current.checks;
    var status = VALID_PRACTICE_STATUS.indexOf(payload.status) >= 0 ? payload.status : current.status;

    memoryState.practice[id] = {
      mode: mode,
      count: mode === "amati" ? null : count,
      checks: mode === "amati" ? [false, false, false] : checks,
      status: status,
      reflectionPhase: current.reflectionPhase,
      updatedAt: new Date().toISOString()
    };
    persist();
    return getPractice(id);
  }

  function saveReflection(id, phaseIndex) {
    if (VALID_MODULES.indexOf(id) < 0) return;
    if (!Number.isInteger(phaseIndex) || phaseIndex < 0 || phaseIndex > 3) return;
    var current = getPractice(id) || {
      mode: null,
      count: null,
      checks: [false, false, false],
      status: null,
      reflectionPhase: null
    };
    current.reflectionPhase = phaseIndex;
    current.updatedAt = new Date().toISOString();
    memoryState.practice[id] = current;
    persist();
  }

  function saveQuizResult(result) {
    if (!result) return;
    memoryState.quiz = {
      score: result.score,
      correct: result.correct,
      total: result.total,
      missedTopics: Array.isArray(result.missedTopics) ? result.missedTopics.slice() : [],
      updatedAt: new Date().toISOString()
    };
    persist();
  }

  function getQuizResult() {
    return memoryState.quiz ? Object.assign({}, memoryState.quiz) : null;
  }

  function getPracticeLabel(status) {
    if (status === "tercapai") return "Target latihan tercapai";
    if (status === "mencoba") return "Sudah mencoba";
    if (status === "pengamatan") return "Latihan pengamatan";
    return null;
  }

  function getModuleStatuses(id) {
    var prac = getPractice(id);
    var practiceStatus = prac ? prac.status : null;
    return {
      completed: isCompleted(id),
      practiceStatus: practiceStatus,
      practiceLabel: getPracticeLabel(practiceStatus)
    };
  }

  function getModuleStatus(id) {
    var st = getModuleStatuses(id);
    if (st.practiceStatus === "tercapai") {
      return { key: "tercapai", label: "Target latihan tercapai" };
    }
    if (st.practiceStatus === "mencoba") {
      return { key: "mencoba", label: "Sudah mencoba" };
    }
    if (st.practiceStatus === "pengamatan") {
      return { key: "pengamatan", label: "Latihan pengamatan" };
    }
    if (st.completed) {
      return { key: "dipelajari", label: "Materi dipelajari" };
    }
    return { key: "belum", label: "Belum dipelajari" };
  }

  function clearAll() {
    memoryState = createDefaultState();
    try {
      root.localStorage.removeItem(KEY);
      storageNotice = "";
      storageAvailable = true;
    } catch (err) {
      storageAvailable = false;
      storageNotice = "Progres sesi dihapus. Penyimpanan perangkat tidak dapat diakses.";
    }
  }

  function getStorageNotice() {
    return storageNotice;
  }

  function hasAnyData() {
    return Boolean(
      memoryState.lastModule ||
      memoryState.completed.length > 0 ||
      Object.keys(memoryState.practice).length > 0 ||
      memoryState.quiz
    );
  }

  root.BasketLab = root.BasketLab || {};
  root.BasketLab.Progress = {
    KEY: KEY,
    load: load,
    setLastModule: setLastModule,
    getLastModule: getLastModule,
    isCompleted: isCompleted,
    toggleCompleted: toggleCompleted,
    getCompletedCount: getCompletedCount,
    getCompletedList: getCompletedList,
    getPractice: getPractice,
    savePractice: savePractice,
    saveReflection: saveReflection,
    saveQuizResult: saveQuizResult,
    getQuizResult: getQuizResult,
    getPracticeLabel: getPracticeLabel,
    getModuleStatuses: getModuleStatuses,
    getModuleStatus: getModuleStatus,
    clearAll: clearAll,
    getStorageNotice: getStorageNotice,
    hasAnyData: hasAnyData
  };
})(window);

