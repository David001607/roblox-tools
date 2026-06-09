document.addEventListener("DOMContentLoaded", () => {
  const APP_VERSION = "1.2.0";
  const ROBUX_PER_EURO = 80;
  const ROBLOX_FEE_RATE = 0.3;
  const DEVEX_USD_PER_ROBUX = 0.0035;
  const USD_TO_EUR_RATE = 0.92;
  const GENERATOR_DELAY_MS = 320;
  const RESULT_FLASH_MS = 480;
  const TOAST_DURATION_MS = 1800;
  const GITHUB_REPO_URL = "https://github.com/TU_USUARIO/roblox-tools/issues/new";
  const HISTORY_STORAGE_KEY = "roblox-tools-history-v1";
  const LAUNCH_CHECKLIST_STORAGE_KEY = "roblox-tools-launch-checklist-v1";
  const INSTALL_STATUS_MESSAGES = {
    ready: "Instalacion disponible en este navegador.",
    installed: "La aplicacion ya esta instalada o en modo standalone.",
    unavailable: "Si tu navegador lo permite, usa su menu para anadir la app a inicio o escritorio.",
    loading: "Preparando instalacion offline..."
  };
  const INSTALL_BUTTON_LABELS = {
    ready: "📲 Instalar aplicación",
    unavailable: "📲 Instalable desde el navegador",
    installed: "✅ Aplicación instalada",
    loading: "📲 Preparando instalación..."
  };

  function getElement(id, required = true) {
    const element = document.getElementById(id);

    if (!element && required) {
      console.error(`Roblox Tools: falta el elemento #${id}`);
    }

    return element;
  }

  function addSafeListener(element, eventName, handler, label) {
    if (!element) {
      return;
    }

    element.addEventListener(eventName, handler);
  }

  const elements = {
    robuxInput: getElement("robuxInput"),
    eurInput: getElement("eurInput"),
    gamePassInput: getElement("gamePassInput"),
    devexRobuxInput: getElement("devexRobuxInput"),
    devexUsdInput: getElement("devexUsdInput"),
    salesCountInput: getElement("salesCountInput"),
    salesPriceInput: getElement("salesPriceInput"),
    salesCommissionInput: getElement("salesCommissionInput"),
    premiumPlayersInput: getElement("premiumPlayersInput"),
    premiumMinutesInput: getElement("premiumMinutesInput"),
    premiumRateInput: getElement("premiumRateInput"),
    goalRobuxInput: getElement("goalRobuxInput"),
    goalPriceInput: getElement("goalPriceInput"),
    goalCommissionInput: getElement("goalCommissionInput"),
    themeInput: getElement("themeInput"),
    descriptionInput: getElement("descriptionInput"),
    aiThemeInput: getElement("aiThemeInput"),
    aiGameNameInput: getElement("aiGameNameInput"),
    aiDescriptionThemeInput: getElement("aiDescriptionThemeInput"),
    ideaThemeInput: getElement("ideaThemeInput"),
    ideaDifficultyInput: getElement("ideaDifficultyInput"),
    ideaMultiplayerInput: getElement("ideaMultiplayerInput"),
    gameEstimatorGenreInput: getElement("gameEstimatorGenreInput", false),
    gameEstimatorPlayersInput: getElement("gameEstimatorPlayersInput", false),
    gameEstimatorMonetizationInput: getElement("gameEstimatorMonetizationInput", false),
    monetizationTypeInput: getElement("monetizationTypeInput", false),
    gamePassGeneratorTypeInput: getElement("gamePassGeneratorTypeInput", false),
    thumbnailThemeInput: getElement("thumbnailThemeInput", false),
    creatorDevExInput: getElement("creatorDevExInput", false),
    updateGeneratorGameInput: getElement("updateGeneratorGameInput", false),
    creatorMonetizationTypeInput: getElement("creatorMonetizationTypeInput", false),
    feedbackTypeInput: getElement("feedbackTypeInput", false),
    feedbackTitleInput: getElement("feedbackTitleInput", false),
    feedbackDescriptionInput: getElement("feedbackDescriptionInput", false),
    feedbackPriorityInput: getElement("feedbackPriorityInput", false),
    feedbackContactInput: getElement("feedbackContactInput", false),
    codexGameInput: getElement("codexGameInput"),
    robuxToEurResult: getElement("robuxToEurResult"),
    eurToRobuxResult: getElement("eurToRobuxResult"),
    commissionResult: getElement("commissionResult"),
    devexUsdResult: getElement("devexUsdResult"),
    devexRobuxResult: getElement("devexRobuxResult"),
    devexSummaryResult: getElement("devexSummaryResult"),
    salesEarningsResult: getElement("salesEarningsResult"),
    premiumPayoutResult: getElement("premiumPayoutResult"),
    goalSalesResult: getElement("goalSalesResult"),
    gameNameResult: getElement("gameNameResult"),
    descriptionResult: getElement("descriptionResult"),
    aiNamesResult: getElement("aiNamesResult"),
    aiDescriptionResult: getElement("aiDescriptionResult"),
    ideaAiResult: getElement("ideaAiResult"),
    gameEstimatorResult: getElement("gameEstimatorResult", false),
    monetizationIdeasResult: getElement("monetizationIdeasResult", false),
    publicationChecklistResult: getElement("publicationChecklistResult", false),
    gamePassGeneratorResult: getElement("gamePassGeneratorResult", false),
    thumbnailTitlesResult: getElement("thumbnailTitlesResult", false),
    launchChecklistInteractive: getElement("launchChecklistInteractive", false),
    localHistoryResult: getElement("localHistoryResult", false),
    creatorDevExResult: getElement("creatorDevExResult", false),
    updateGeneratorResult: getElement("updateGeneratorResult", false),
    dailyRewardsResult: getElement("dailyRewardsResult", false),
    creatorMonetizationResult: getElement("creatorMonetizationResult", false),
    creatorRoadmapResult: getElement("creatorRoadmapResult", false),
    feedbackReportResult: getElement("feedbackReportResult", false),
    codexPromptResult: getElement("codexPromptResult"),
    aiNameStatus: getElement("aiNameStatus"),
    aiDescriptionStatus: getElement("aiDescriptionStatus"),
    ideaAiStatus: getElement("ideaAiStatus"),
    gameEstimatorStatus: getElement("gameEstimatorStatus", false),
    monetizationIdeasStatus: getElement("monetizationIdeasStatus", false),
    publicationChecklistStatus: getElement("publicationChecklistStatus", false),
    gamePassGeneratorStatus: getElement("gamePassGeneratorStatus", false),
    thumbnailTitlesStatus: getElement("thumbnailTitlesStatus", false),
    launchChecklistStatus: getElement("launchChecklistStatus", false),
    historyStatus: getElement("historyStatus", false),
    creatorDevExStatus: getElement("creatorDevExStatus", false),
    updateGeneratorStatus: getElement("updateGeneratorStatus", false),
    dailyRewardsStatus: getElement("dailyRewardsStatus", false),
    creatorMonetizationStatus: getElement("creatorMonetizationStatus", false),
    creatorFeedbackStatus: getElement("creatorFeedbackStatus", false),
    feedbackReportStatus: getElement("feedbackReportStatus", false),
    codexPromptStatus: getElement("codexPromptStatus"),
    toast: getElement("toast", false),
    installAppButton: getElement("installAppButton", false),
    installStatus: getElement("installStatus", false),
    generateAiNamesButton: getElement("generateAiNamesButton"),
    generateAiDescriptionButton: getElement("generateAiDescriptionButton"),
    generateIdeaAiButton: getElement("generateIdeaAiButton"),
    generateGameEstimatorButton: getElement("generateGameEstimatorButton", false),
    generateMonetizationIdeasButton: getElement("generateMonetizationIdeasButton", false),
    generatePublicationChecklistButton: getElement("generatePublicationChecklistButton", false),
    generateGamePassIdeasButton: getElement("generateGamePassIdeasButton", false),
    generateThumbnailTitlesButton: getElement("generateThumbnailTitlesButton", false),
    generateCreatorDevExButton: getElement("generateCreatorDevExButton", false),
    generateUpdateGeneratorButton: getElement("generateUpdateGeneratorButton", false),
    generateDailyRewardsButton: getElement("generateDailyRewardsButton", false),
    generateCreatorMonetizationButton: getElement("generateCreatorMonetizationButton", false),
    generateFeedbackReportButton: getElement("generateFeedbackReportButton", false),
    clearLocalHistoryButton: getElement("clearLocalHistoryButton", false),
    openGithubIssueButton: getElement("openGithubIssueButton", false),
    creatorReportBugButton: getElement("creatorReportBugButton", false),
    creatorSuggestToolButton: getElement("creatorSuggestToolButton", false),
    creatorViewRoadmapButton: getElement("creatorViewRoadmapButton", false),
    generateCodexPromptButton: getElement("generateCodexPromptButton"),
    generateNameButton: getElement("generateNameButton"),
    generateDescriptionButton: getElement("generateDescriptionButton"),
    appVersionNavbar: getElement("appVersionNavbar", false),
    appVersionBadge: getElement("appVersionBadge", false),
    appVersionFooter: getElement("appVersionFooter", false),
    appVersionChangelog: getElement("appVersionChangelog", false)
  };

  let toastTimeoutId = 0;
  let deferredInstallPrompt = null;
  let isBootstrapping = true;

  const namePrefixes = [
    "Sky", "Shadow", "Neon", "Turbo", "Block", "Lunar", "Pixel", "Titan", "Echo", "Solar",
    "Frost", "Mega", "Quantum", "Wild", "Crimson", "Aqua", "Mystic", "Steel", "Phantom", "Nova"
  ];

  const nameCores = [
    "Rush", "Arena", "World", "Quest", "Tycoon", "Legends", "Empire", "Escape", "Simulator", "Clash",
    "Raid", "Forge", "Frontier", "Obby", "Survival", "Factory", "Battles", "Odyssey", "Crew", "Storm"
  ];

  const nameSuffixes = [
    "X", "Online", "Reborn", "Unlimited", "Rise", "Club", "Zone", "Protocol", "Mayhem", "Chronicles",
    "Zero", "Deluxe", "Ultra", "Heroes", "2", "Rush", "Saga", "Core", "Impact", "Prime"
  ];

  const intensityWords = [
    "rapidas", "competitivas", "caoticas", "estrategicas", "dinamicas", "adictivas", "cooperativas", "repetibles"
  ];

  const progressionWords = [
    "progresion constante", "mejoras desbloqueables", "recompensas diarias", "objetivos por sesion",
    "retos por fases", "misiones por zonas", "eventos sorpresa", "sistemas de rareza"
  ];

  const rewardWords = [
    "recompensas visuales", "skins exclusivas", "logros coleccionables", "bonos temporales",
    "mascotas tematicas", "efectos especiales", "equipamiento raro", "mejoras permanentes"
  ];

  const mechanicVerbs = [
    "explorar", "escalar", "sobrevivir", "construir", "recolectar", "automatizar", "coordinarse", "competir",
    "capturar", "defender", "transportar", "gestionar"
  ];

  const mechanicObjects = [
    "zonas en rotacion", "oleadas de enemigos", "recursos limitados", "misiones encadenadas",
    "puzzles ligeros", "eventos del mapa", "objetivos por equipo", "mejoras de base"
  ];

  const monetizationTypes = [
    "cosmeticos premium", "accesos VIP ligeros", "boosts de progreso moderados", "recompensas diarias ampliadas",
    "paquetes de personalizacion", "pases de temporada suaves", "animaciones exclusivas", "efectos visuales opcionales"
  ];

  const gamepassIdeas = [
    "VIP con bonus de recompensas", "inventario ampliado", "efectos visuales exclusivos", "multiplicador de monedas",
    "teletransporte rapido", "ranura extra de mascota", "cola prioritaria", "cofres diarios premium",
    "trail exclusivo", "animaciones especiales", "slots extra de guardado", "pack de emotes"
  ];

  const codexSystems = [
    "loop principal", "sistema de progreso", "inventario", "economia", "misiones", "matchmaking",
    "UI principal", "guardado de datos", "monetizacion", "tutorial"
  ];

  const codexFolders = [
    "ReplicatedStorage para modulos compartidos y remotes",
    "ServerScriptService para logica de servidor y validaciones",
    "StarterPlayer para controles y scripts de cliente",
    "StarterGui para HUD, menus y feedback visual",
    "Workspace con zonas, spawns y puntos de interaccion",
    "ServerStorage para plantillas y contenido no replicado"
  ];

  const publicationChecklistItems = [
    "Icono atractivo y reconocible preparado.",
    "Thumbnail principal y secundarios revisados.",
    "Descripcion clara con beneficios y loop del juego.",
    "Gamepasses configurados y probados.",
    "Tutorial inicial corto y entendible.",
    "Monetizacion equilibrada sin bloquear progreso base.",
    "Optimizacion movil revisada en controles y UI.",
    "Pruebas finales de rendimiento, errores y onboarding."
  ];

  const gamePassNamePatterns = [
    "VIP {theme}",
    "Mega Pack {theme}",
    "Boost {theme}",
    "{theme} Plus",
    "Starter Pack {theme}",
    "Elite {theme}",
    "{theme} Pro",
    "Ultra {theme}"
  ];

  const thumbnailTitlePatterns = [
    "{theme} INSANO",
    "NO LO ESPERABA",
    "EL MEJOR {theme}",
    "CASI IMPOSIBLE",
    "ROBLOX {theme} TOP",
    "NUEVO {theme} EPICO",
    "LO CONSEGUI",
    "MUY ROTO",
    "SECRETO DE {theme}",
    "ASI SE GANA"
  ];

  const dailyRewardTemplates = [
    { reward: "Monedas", amount: 100 },
    { reward: "Monedas", amount: 180 },
    { reward: "Gema", amount: 3 },
    { reward: "Monedas", amount: 320 },
    { reward: "Boost x2", amount: 1 },
    { reward: "Gema", amount: 6 },
    { reward: "Caja premium", amount: 1 }
  ];

  function formatEuro(value) {
    return `${value.toFixed(2).replace(".", ",")} €`;
  }

  function formatUsd(value) {
    return `$${value.toFixed(2)}`;
  }

  function formatRobux(value) {
    return `${Math.round(value)} Robux`;
  }

  function formatSales(value) {
    return `${Math.ceil(value)} ventas`;
  }

  function getCommissionRateFromInput(input, fallbackRate = ROBLOX_FEE_RATE) {
    if (!input) {
      return fallbackRate;
    }

    const commissionPercent = Number(input.value);

    if (Number.isNaN(commissionPercent)) {
      return fallbackRate;
    }

    return Math.min(Math.max(commissionPercent, 0), 100) / 100;
  }

  function randomFrom(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function shuffle(items) {
    const copy = [...items];

    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }

    return copy;
  }

  function pickUnique(items, count) {
    return shuffle(items).slice(0, count);
  }

  function capitalizeWords(text) {
    return text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  }

  function slugWords(text) {
    return text
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9áéíóúñü\s-]/gi, " ")
      .split(/\s+/)
      .filter(Boolean);
  }

  function escapeHtml(text) {
    return text
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll("\"", "&quot;")
      .replaceAll("'", "&#39;");
  }

  function normalizeTheme(value, fallback = "aventura") {
    return value && value.trim() ? value.trim() : fallback;
  }

  function applyAppVersion() {
    if (elements.appVersionNavbar) {
      elements.appVersionNavbar.textContent = `v${APP_VERSION}`;
    }

    if (elements.appVersionBadge) {
      elements.appVersionBadge.textContent = `v${APP_VERSION}`;
    }

    if (elements.appVersionFooter) {
      elements.appVersionFooter.textContent = `Versión ${APP_VERSION}`;
    }

    if (elements.appVersionChangelog) {
      elements.appVersionChangelog.textContent = `v${APP_VERSION}`;
    }
  }

  function canUseLocalStorage() {
    try {
      const testKey = "__roblox_tools_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  function readStoredJson(key, fallback) {
    if (!canUseLocalStorage()) {
      return fallback;
    }

    try {
      const rawValue = window.localStorage.getItem(key);
      return rawValue ? JSON.parse(rawValue) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStoredJson(key, value) {
    if (!canUseLocalStorage()) {
      return false;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function getResultBox(element) {
    return element ? element.closest(".result-box") : null;
  }

  function updateEmptyState(element, emptyMessage = "✨ El resultado aparecera aqui cuando generes contenido.") {
    const resultBox = getResultBox(element);

    if (!resultBox) {
      return;
    }

    const text = extractTextForCopy(element);
    const hasContent = Boolean(text.trim());

    resultBox.dataset.emptyMessage = emptyMessage;
    resultBox.classList.toggle("is-empty", !hasContent);
  }

  function animateResult(element) {
    const resultBox = getResultBox(element);

    if (!resultBox) {
      return;
    }

    resultBox.classList.remove("is-updated");
    void resultBox.offsetWidth;
    resultBox.classList.add("is-updated");

    window.setTimeout(() => {
      resultBox.classList.remove("is-updated");
    }, RESULT_FLASH_MS);
  }

  function refreshResult(element, emptyMessage) {
    updateEmptyState(element, emptyMessage);
    animateResult(element);
  }

  function showToast(message) {
    if (!elements.toast) {
      return;
    }

    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");

    if (toastTimeoutId) {
      window.clearTimeout(toastTimeoutId);
    }

    toastTimeoutId = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, TOAST_DURATION_MS);
  }

  function setInstallAvailability(isVisible, message = "") {
    if (elements.installStatus) {
      elements.installStatus.textContent = message;
    }
  }

  function setInstallButtonState(mode) {
    if (!elements.installAppButton) {
      return;
    }

    const label = INSTALL_BUTTON_LABELS[mode] || INSTALL_BUTTON_LABELS.unavailable;
    elements.installAppButton.textContent = label;
    elements.installAppButton.disabled = mode === "installed" || mode === "loading";
  }

  function isStandaloneMode() {
    const supportsDisplayMode = typeof window.matchMedia === "function";
    return (supportsDisplayMode && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }

  function setStatus(element, message, type = "") {
    if (!element) {
      return;
    }

    const iconByType = {
      loading: "⌛",
      success: "✅",
      error: "⚠️"
    };

    element.textContent = message ? `${iconByType[type] ? `${iconByType[type]} ` : ""}${message}` : "";
    element.className = `status-message${type ? ` status-${type}` : ""}`;
  }

  function setButtonLoading(button, isLoading) {
    if (!button) {
      return;
    }

    if (!button.dataset.defaultLabel) {
      button.dataset.defaultLabel = button.textContent;
    }

    button.disabled = isLoading;
    button.textContent = isLoading ? "Generando..." : button.dataset.defaultLabel;
  }

  function wait(ms) {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  function buildThemeTokens(theme) {
    const words = slugWords(theme);

    return {
      short: capitalizeWords(words.slice(0, 2).join(" ")) || "Aventura",
      first: capitalizeWords(words[0] || "Aventura"),
      compact: capitalizeWords(words.slice(0, 1).join(" ")) || "Aventura"
    };
  }

  function updateRobuxToEuro() {
    if (!elements.robuxInput || !elements.robuxToEurResult) {
      return;
    }

    const robux = Number(elements.robuxInput.value) || 0;
    elements.robuxToEurResult.textContent = formatEuro(robux / ROBUX_PER_EURO);
    updateEmptyState(elements.robuxToEurResult, "💡 Introduce una cantidad de Robux para ver la conversion.");
  }

  function updateEuroToRobux() {
    if (!elements.eurInput || !elements.eurToRobuxResult) {
      return;
    }

    const euros = Number(elements.eurInput.value) || 0;
    elements.eurToRobuxResult.textContent = formatRobux(euros * ROBUX_PER_EURO);
    updateEmptyState(elements.eurToRobuxResult, "💡 Introduce un presupuesto en euros para estimar Robux.");
  }

  function updateCommission() {
    if (!elements.gamePassInput || !elements.commissionResult) {
      return;
    }

    const price = Number(elements.gamePassInput.value) || 0;
    elements.commissionResult.textContent = formatRobux(price * (1 - ROBLOX_FEE_RATE));
    updateEmptyState(elements.commissionResult, "💡 Escribe un precio para calcular la ganancia del creador.");
  }

  function updateDevEx() {
    if (!elements.devexRobuxInput || !elements.devexUsdInput || !elements.devexUsdResult || !elements.devexRobuxResult || !elements.devexSummaryResult) {
      return;
    }

    const robux = Number(elements.devexRobuxInput.value) || 0;
    const usd = Number(elements.devexUsdInput.value) || 0;
    const convertedUsd = robux * DEVEX_USD_PER_ROBUX;
    const convertedRobux = DEVEX_USD_PER_ROBUX > 0 ? usd / DEVEX_USD_PER_ROBUX : 0;

    elements.devexUsdResult.textContent = formatUsd(convertedUsd);
    elements.devexRobuxResult.textContent = formatRobux(convertedRobux);
    elements.devexSummaryResult.textContent = `Robux a USD: ${formatUsd(convertedUsd)} | USD a Robux: ${formatRobux(convertedRobux)}`;
    updateEmptyState(elements.devexUsdResult, "💡 Introduce Robux para ver la conversion aproximada a USD.");
    updateEmptyState(elements.devexRobuxResult, "💡 Introduce USD para estimar cuantos Robux necesitas.");
  }

  function updateSalesEarnings() {
    if (!elements.salesCountInput || !elements.salesPriceInput || !elements.salesCommissionInput || !elements.salesEarningsResult) {
      return;
    }

    const salesCount = Number(elements.salesCountInput.value) || 0;
    const price = Number(elements.salesPriceInput.value) || 0;
    const feeRate = getCommissionRateFromInput(elements.salesCommissionInput);
    elements.salesEarningsResult.textContent = formatRobux(salesCount * price * (1 - feeRate));
    updateEmptyState(elements.salesEarningsResult, "💡 Completa ventas y precio para ver tu ganancia neta.");
  }

  function updatePremiumPayout() {
    if (!elements.premiumPlayersInput || !elements.premiumMinutesInput || !elements.premiumRateInput || !elements.premiumPayoutResult) {
      return;
    }

    const players = Number(elements.premiumPlayersInput.value) || 0;
    const minutes = Number(elements.premiumMinutesInput.value) || 0;
    const robuxPerHour = Number(elements.premiumRateInput.value) || 0;
    elements.premiumPayoutResult.textContent = formatRobux((players * minutes * robuxPerHour) / 60);
    updateEmptyState(elements.premiumPayoutResult, "💡 Ajusta jugadores, tiempo y payout para ver la estimacion.");
  }

  function updateGoalSales() {
    if (!elements.goalRobuxInput || !elements.goalPriceInput || !elements.goalCommissionInput || !elements.goalSalesResult) {
      return;
    }

    const goalRobux = Number(elements.goalRobuxInput.value) || 0;
    const price = Number(elements.goalPriceInput.value) || 0;
    const feeRate = getCommissionRateFromInput(elements.goalCommissionInput);
    const netPerSale = price * (1 - feeRate);

    if (goalRobux > 0 && netPerSale <= 0) {
      elements.goalSalesResult.textContent = "No posible";
      updateEmptyState(elements.goalSalesResult, "💡 Completa objetivo, precio y comision para calcular ventas.");
      return;
    }

    elements.goalSalesResult.textContent = formatSales(netPerSale > 0 ? goalRobux / netPerSale : 0);
    updateEmptyState(elements.goalSalesResult, "💡 Completa objetivo, precio y comision para calcular ventas.");
  }

  function buildGeneratedName(theme) {
    const tokens = buildThemeTokens(theme);
    const patterns = [
      () => `${tokens.first} ${randomFrom(nameCores)} ${randomFrom(nameSuffixes)}`,
      () => `${randomFrom(namePrefixes)} ${tokens.first} ${randomFrom(nameSuffixes)}`,
      () => `${randomFrom(namePrefixes)} ${randomFrom(nameCores)} ${tokens.compact}`,
      () => `${tokens.compact} ${randomFrom(nameCores)}`,
      () => `${randomFrom(namePrefixes)} ${tokens.first} Legends`,
      () => `${tokens.first} ${randomFrom(nameCores)} Online`
    ];

    return randomFrom(patterns)().replace(/\s+/g, " ").trim();
  }

  function generateNameList(theme) {
    const names = new Set();

    while (names.size < 10) {
      names.add(buildGeneratedName(theme));
    }

    return [...names];
  }

  function generateDescriptionData(gameName, theme) {
    const normalizedTheme = normalizeTheme(theme, "aventura");
    const introPatterns = [
      `${gameName} te mete de lleno en una experiencia de ${normalizedTheme} con partidas ${randomFrom(intensityWords)} y objetivos claros desde el primer minuto.`,
      `En ${gameName}, el corazon de la experiencia es una propuesta de ${normalizedTheme} disenada para enganchar rapido y escalar sesion tras sesion.`,
      `${gameName} mezcla ${normalizedTheme} con decisiones rapidas, progreso visible y momentos pensados para compartir con amigos.`
    ];
    const longPatterns = [
      `Avanza por mapas cambiantes, mejora tu estrategia y desbloquea contenido mientras dominas un loop centrado en ${randomFrom(progressionWords)}.`,
      `Cada sesion combina ${randomFrom(mechanicVerbs)} ${randomFrom(mechanicObjects)} con ${randomFrom(rewardWords)} para que siempre haya una meta cercana.`,
      `La progresion se apoya en ${randomFrom(progressionWords)} y en un ritmo pensado para que el jugador sienta mejora constante sin perder claridad.`
    ];
    const features = pickUnique([
      `Partidas ${randomFrom(intensityWords)}`,
      capitalizeWords(randomFrom(progressionWords)),
      capitalizeWords(randomFrom(rewardWords)),
      `${capitalizeWords(randomFrom(mechanicVerbs))} ${randomFrom(mechanicObjects)}`,
      "Recompensas por volver cada dia",
      "Sistema de mejora facil de entender"
    ], 3);

    return {
      shortDescription: randomFrom(introPatterns),
      longDescription: randomFrom(longPatterns),
      features,
      emojis: randomFrom(["⚔️ 🚀 🏆", "🎮 💎 🔥", "🧱 🌌 ⚡", "👑 🎯 💥"])
    };
  }

  function difficultyLabel(value) {
    return value === "alta" ? "Alta" : value === "facil" ? "Facil" : "Media";
  }

  function multiplayerLabel(value) {
    return value === "si" ? "multijugador" : "para un jugador";
  }

  function generateIdeaData(theme, difficulty, multiplayer) {
    const normalizedTheme = normalizeTheme(theme, "aventura");
    const complexityMap = {
      facil: "alcance compacto con pocos sistemas criticos y produccion visual contenida",
      media: "equilibrio entre profundidad jugable y tiempo razonable de implementacion",
      alta: "varios sistemas conectados, fuerte necesidad de testing y contenido sostenido"
    };

    return {
      name: buildGeneratedName(normalizedTheme),
      mainMechanic: `${capitalizeWords(randomFrom(mechanicVerbs))} ${randomFrom(mechanicObjects)} en una experiencia ${multiplayerLabel(multiplayer)} de ${normalizedTheme} con ${randomFrom(progressionWords)}.`,
      monetization: `${capitalizeWords(randomFrom(monetizationTypes))}, ${randomFrom(monetizationTypes)} y recompensas extra ligadas al tiempo de juego sin bloquear el loop principal.`,
      gamepasses: pickUnique(gamepassIdeas, 3),
      developmentDifficulty: `${difficultyLabel(difficulty)}: ${complexityMap[difficulty] || complexityMap.media}`
    };
  }

  function generateCodexData(gameDescription) {
    const summary = normalizeTheme(gameDescription, "juego de aventura en Roblox");
    const tokens = buildThemeTokens(summary);
    const primarySystems = pickUnique(codexSystems, 5);

    return {
      prompt: `Crea en Roblox Studio un prototipo funcional de "${tokens.short}" basado en esta idea: ${summary}. Organiza el trabajo por fases, separa cliente y servidor, usa modulos reutilizables, documenta cada sistema clave y prioriza primero un vertical slice jugable antes de ampliar contenido. Incluye ${primarySystems.join(", ")} y deja el proyecto preparado para futuras iteraciones.`,
      tasks: [
        `Definir el MVP de ${tokens.short} con un loop principal claro, una meta por sesion y reglas jugables medibles.`,
        `Montar la arquitectura base con modulos separados para ${primarySystems.slice(0, 3).join(", ")}.`,
        "Crear un vertical slice jugable con mapa inicial, UI minima y feedback visual suficiente para testear el nucleo.",
        "Anadir progresion, recompensas y primeras capas de monetizacion sin romper el equilibrio base.",
        "Pulir onboarding, telemetria basica y estructura de contenido para seguir iterando."
      ],
      projectStructure: [
        randomFrom(codexFolders),
        randomFrom(codexFolders.filter((item) => item !== codexFolders[0])),
        randomFrom(codexFolders.filter((item) => item !== codexFolders[1])),
        "Modules separados por dominio: gameplay, datos, UI, economia y utilidades compartidas."
      ],
      developmentOrder: [
        "Arquitectura base, convenciones y utilidades comunes.",
        `Implementacion del loop principal de ${tokens.short} y sus estados de partida.`,
        `Sistemas de ${primarySystems.slice(0, 2).join(" y ")} con datos persistentes basicos.`,
        "Interfaz, tutorial y monetizacion opcional.",
        "Pulido final, balance, contenido extra y pruebas de retencion."
      ]
    };
  }

  function generateGameEstimatorData(genre, expectedPlayers, monetization) {
    const normalizedGenre = normalizeTheme(genre, "aventura");
    const players = Math.max(Number(expectedPlayers) || 1, 1);
    const monetizationText = normalizeTheme(monetization, "cosmeticos y gamepasses suaves");
    const isLargeMultiplayer = players >= 20;
    const hasComplexMonetization = /economia|pases|boost|tienda|pets|gacha|trade|temporada/i.test(monetizationText);
    const isDemandingGenre = /roleplay|mmo|simulador|terror cooperativo|survival|supervivencia/i.test(normalizedGenre);

    let score = 1;
    if (players >= 8) score += 1;
    if (isLargeMultiplayer) score += 1;
    if (hasComplexMonetization) score += 1;
    if (isDemandingGenre) score += 1;

    const difficulty = score >= 5 ? "Alta" : score >= 3 ? "Media" : "Baja";
    const timeEstimate = score >= 5 ? "4 a 8 meses para un MVP solido" : score >= 3 ? "6 a 12 semanas para un MVP claro" : "2 a 6 semanas para un prototipo publicable";
    const complexity = score >= 5 ? "Alta: varios sistemas conectados, testing frecuente y contenido sostenido." : score >= 3 ? "Media: alcance razonable con algunos sistemas clave." : "Baja: loop sencillo y iteracion rapida.";
    const recommendation = score >= 5
      ? `Empieza con una version reducida de ${normalizedGenre}, limita sistemas secundarios y valida primero la retencion base antes de ampliar monetizacion.`
      : score >= 3
        ? `Construye un vertical slice de ${normalizedGenre}, prueba sesiones de ${players} jugadores y deja la monetizacion avanzada para una segunda fase.`
        : `Prioriza una experiencia directa de ${normalizedGenre}, publica rapido y mejora contenido y monetizacion despues de recibir feedback inicial.`;

    return {
      difficulty,
      timeEstimate,
      complexity,
      recommendation,
      players,
      monetizationText
    };
  }

  function generateMonetizationIdeasData(gameType) {
    const normalizedType = normalizeTheme(gameType, "aventura");

    return {
      gamepasses: pickUnique([
        "VIP con recompensas diarias extra",
        "Inventario ampliado",
        "Multiplicador ligero de monedas",
        "Emotes y efectos exclusivos",
        "Acceso rapido a zonas visitadas",
        "Mascota o companion cosmetico"
      ], 3),
      developerProducts: pickUnique([
        "Pack de moneda blanda",
        "Revivir durante una partida",
        "Booster temporal de progreso",
        "Cofre de recursos instantaneo",
        "Ticket para evento especial",
        "Reintento de recompensa diaria"
      ], 3),
      premiumRewards: pickUnique([
        "Bonus de recompensa por sesion",
        "Etiqueta visual Premium",
        "Skin exclusiva mensual",
        "Slots adicionales cosmeticos"
      ], 2),
      revenueIdeas: [
        `Para ${normalizedType}, combina pases permanentes con productos consumibles para no depender solo de una venta unica.`,
        "Separa monetizacion cosmetica de monetizacion funcional para mantener una percepcion justa.",
        "Lanza primero una tienda pequeña y ampliala segun los objetos que mejor conviertan."
      ]
    };
  }

  function generatePublicationChecklist() {
    return shuffle(publicationChecklistItems);
  }

  function generateGamePassIdeasData(gameType) {
    const normalizedType = normalizeTheme(gameType, "aventura");
    const priceOptions = [49, 79, 99, 149, 199, 249, 299, 399];
    const advantages = [
      "bonus ligero de monedas",
      "acceso a zona exclusiva",
      "slot extra de inventario",
      "cofre diario adicional",
      "efecto visual premium",
      "mascota cosmetica",
      "teletransporte rapido",
      "pase VIP con recompensas suaves"
    ];
    const balanceLabels = [
      "Equilibrado",
      "Equilibrado",
      "Equilibrado",
      "Puede rozar pay to win si se exagera"
    ];

    return gamePassNamePatterns.slice(0, 8).map((pattern, index) => ({
      name: pattern.replace("{theme}", capitalizeWords(normalizedType)),
      price: priceOptions[index],
      advantage: advantages[index],
      balance: balanceLabels[index % balanceLabels.length]
    }));
  }

  function generateThumbnailTitles(theme) {
    const normalizedTheme = normalizeTheme(theme, "roblox").toUpperCase();
    return thumbnailTitlePatterns.slice(0, 10).map((pattern) => pattern.replace("{theme}", normalizedTheme));
  }

  function generateCreatorDevExData(robuxValue) {
    const robux = Math.max(Number(robuxValue) || 0, 0);
    const usd = robux * DEVEX_USD_PER_ROBUX;
    const eur = usd * USD_TO_EUR_RATE;

    return {
      robux,
      usd,
      eur,
      note: "Estimacion aproximada basada en una tasa orientativa de DevEx y cambio USD/EUR."
    };
  }

  function generateUpdateData(gameName) {
    const normalizedGameName = normalizeTheme(gameName, "Tu juego de Roblox");
    const updateTitles = [
      `${normalizedGameName} - Update de progreso y recompensas`,
      `${normalizedGameName} - Nuevo parche de calidad de vida`,
      `${normalizedGameName} - Mejoras, balance y contenido nuevo`
    ];
    const changes = pickUnique([
      "Nuevas recompensas diarias mas claras y equilibradas.",
      "Ajustes de balance en progresion y economia.",
      "Mejoras visuales en menus y feedback del jugador.",
      "Correccion de bugs reportados por la comunidad.",
      "Optimizacion general para movil y sesiones largas.",
      "Nuevas recompensas o elementos cosmeticos desbloqueables."
    ], 4);
    const title = randomFrom(updateTitles);

    return {
      title,
      changes,
      discordText: `📢 ${title}\n\n${changes.map((item) => `• ${item}`).join("\n")}\n\nEntrad hoy y decidnos que os parece.`,
      robloxText: `${title}\n\n- ${changes.join("\n- ")}\n\nGracias por jugar y seguir enviando feedback.`
    };
  }

  function generateDailyRewardsData() {
    return dailyRewardTemplates.map((item, index) => ({
      day: index + 1,
      reward: item.reward,
      amount: item.amount
    }));
  }

  function generateCreatorMonetizationPlan(gameType) {
    const normalizedType = normalizeTheme(gameType, "aventura");

    return {
      gamepasses: pickUnique([
        `VIP ${capitalizeWords(normalizedType)}`,
        "Inventario ampliado",
        "Teletransporte rapido",
        "Boost de monedas suave",
        "Mascota cosmetica premium"
      ], 3),
      developerProducts: pickUnique([
        "Pack de moneda blanda",
        "Revivir en partida",
        "Booster de 15 minutos",
        "Cofre instantaneo",
        "Ticket de evento especial"
      ], 3),
      premiumRewards: pickUnique([
        "Bonus diario para usuarios Premium",
        "Etiqueta visual exclusiva",
        "Skin o efecto mensual",
        "Cola prioritaria ligera"
      ], 2),
      tips: [
        `Para ${normalizedType}, combina monetizacion cosmetica con una capa ligera de conveniencia.`,
        "Evita vender poder bruto al principio; prueba primero conversion y retencion.",
        "Lanza pocos productos y amplialos en funcion de los que mejor rindan."
      ]
    };
  }

  function generateCreatorRoadmap() {
    return [
      "v1.2: herramientas para creadores, monetizacion y planning.",
      "Proxima mejora: mas plantillas de publicacion y analisis rapido de ideas.",
      "Futuro: exportaciones mas comodas y mejores flujos de feedback."
    ];
  }

  function buildLaunchChecklistText() {
    if (!elements.launchChecklistInteractive) {
      return "";
    }

    const items = [...elements.launchChecklistInteractive.querySelectorAll("[data-launch-check]")];
    return items
      .map((input) => {
        const label = input.parentElement ? input.parentElement.textContent.trim() : "Tarea";
        return `${input.checked ? "[x]" : "[ ]"} ${label}`;
      })
      .join("\n");
  }

  function saveHistoryEntry(label, text) {
    if (isBootstrapping || !text.trim()) {
      return;
    }

    const currentHistory = readStoredJson(HISTORY_STORAGE_KEY, []);
    const nextHistory = [
      {
        label,
        text,
        createdAt: new Date().toISOString()
      },
      ...currentHistory
    ].slice(0, 10);

    if (writeStoredJson(HISTORY_STORAGE_KEY, nextHistory)) {
      renderLocalHistory(nextHistory);
    }
  }

  function renderLocalHistory(historyItems = readStoredJson(HISTORY_STORAGE_KEY, [])) {
    if (!elements.localHistoryResult) {
      return;
    }

    if (!historyItems.length) {
      elements.localHistoryResult.innerHTML = "";
      updateEmptyState(elements.localHistoryResult, "✨ Tus ultimos 10 resultados generados apareceran aqui.");
      return;
    }

    elements.localHistoryResult.innerHTML = historyItems
      .map((item) => `<li><strong>${escapeHtml(item.label)}:</strong> ${escapeHtml(item.text)}</li>`)
      .join("");
    refreshResult(elements.localHistoryResult, "✨ Tus ultimos 10 resultados generados apareceran aqui.");
  }

  function saveLaunchChecklistState() {
    if (!elements.launchChecklistInteractive) {
      return;
    }

    const checklistState = [...elements.launchChecklistInteractive.querySelectorAll("[data-launch-check]")]
      .reduce((accumulator, input) => {
        accumulator[input.dataset.launchCheck] = input.checked;
        return accumulator;
      }, {});

    if (writeStoredJson(LAUNCH_CHECKLIST_STORAGE_KEY, checklistState)) {
      setStatus(elements.launchChecklistStatus, "Checklist guardado localmente.", "success");
    } else {
      setStatus(elements.launchChecklistStatus, "No se pudo guardar localmente.", "error");
    }
  }

  function loadLaunchChecklistState() {
    if (!elements.launchChecklistInteractive) {
      return;
    }

    const checklistState = readStoredJson(LAUNCH_CHECKLIST_STORAGE_KEY, {});
    [...elements.launchChecklistInteractive.querySelectorAll("[data-launch-check]")].forEach((input) => {
      input.checked = Boolean(checklistState[input.dataset.launchCheck]);
    });
  }

  function generateFeedbackReportData() {
    const type = elements.feedbackTypeInput ? elements.feedbackTypeInput.value || "Bug" : "Bug";
    const title = elements.feedbackTitleInput && elements.feedbackTitleInput.value.trim()
      ? elements.feedbackTitleInput.value.trim()
      : `${type}: pendiente de definir`;
    const description = elements.feedbackDescriptionInput && elements.feedbackDescriptionInput.value.trim()
      ? elements.feedbackDescriptionInput.value.trim()
      : "Sin descripcion adicional.";
    const priority = elements.feedbackPriorityInput ? elements.feedbackPriorityInput.value || "Media" : "Media";
    const contact = elements.feedbackContactInput && elements.feedbackContactInput.value.trim()
      ? elements.feedbackContactInput.value.trim()
      : "No facilitado";

    const body = [
      `Tipo: ${type}`,
      `Titulo: ${title}`,
      `Prioridad: ${priority}`,
      `Contacto: ${contact}`,
      "",
      "Descripcion:",
      description,
      "",
      "Contexto:",
      "- Generado desde Roblox Tools",
      "- Reporte preparado offline"
    ].join("\n");

    return {
      type,
      title,
      priority,
      contact,
      description,
      body
    };
  }

  function renderAiNames(names) {
    if (!elements.aiNamesResult) {
      return;
    }

    elements.aiNamesResult.innerHTML = names
      .map((name) => `<li>${escapeHtml(name)}</li>`)
      .join("");
    refreshResult(elements.aiNamesResult, "✨ Genera una tanda de nombres para ver ideas aqui.");
    saveHistoryEntry("Nombres de Juegos", extractTextForCopy(elements.aiNamesResult));
  }

  function renderAiDescription(data) {
    if (!elements.aiDescriptionResult) {
      return;
    }

    elements.aiDescriptionResult.innerHTML = `
      <p><strong>Descripcion corta:</strong> ${escapeHtml(data.shortDescription)}</p>
      <p><strong>Descripcion larga:</strong> ${escapeHtml(data.longDescription)}</p>
      <p><strong>Caracteristicas:</strong></p>
      <ul>${data.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
      <p><strong>Emojis:</strong> ${escapeHtml(data.emojis)}</p>
    `;
    refreshResult(elements.aiDescriptionResult, "✨ La descripcion aparecera aqui cuando la generes.");
    saveHistoryEntry("Descripciones Utiles", extractTextForCopy(elements.aiDescriptionResult));
  }

  function renderIdeaAi(data) {
    if (!elements.ideaAiResult) {
      return;
    }

    elements.ideaAiResult.innerHTML = `
      <p><strong>Nombre:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Mecanica principal:</strong> ${escapeHtml(data.mainMechanic)}</p>
      <p><strong>Monetizacion:</strong> ${escapeHtml(data.monetization)}</p>
      <p><strong>Gamepasses sugeridos:</strong></p>
      <ul>${data.gamepasses.map((gamepass) => `<li>${escapeHtml(gamepass)}</li>`).join("")}</ul>
      <p><strong>Dificultad de desarrollo:</strong> ${escapeHtml(data.developmentDifficulty)}</p>
    `;
    refreshResult(elements.ideaAiResult, "✨ Tu concepto de juego aparecera aqui.");
    saveHistoryEntry("Ideas de Juegos", extractTextForCopy(elements.ideaAiResult));
  }

  function renderCodexPrompt(data) {
    if (!elements.codexPromptResult) {
      return;
    }

    elements.codexPromptResult.innerHTML = `
      <p><strong>Prompt para Codex:</strong></p>
      <p>${escapeHtml(data.prompt)}</p>
      <p><strong>Lista de tareas:</strong></p>
      <ol>${data.tasks.map((task) => `<li>${escapeHtml(task)}</li>`).join("")}</ol>
      <p><strong>Estructura del proyecto:</strong></p>
      <ul>${data.projectStructure.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Orden recomendado de desarrollo:</strong></p>
      <ol>${data.developmentOrder.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    `;
    refreshResult(elements.codexPromptResult, "✨ El plan tecnico aparecera aqui cuando lo generes.");
    saveHistoryEntry("Prompt para Codex", extractTextForCopy(elements.codexPromptResult));
  }

  function renderGameEstimator(data) {
    if (!elements.gameEstimatorResult) {
      return;
    }

    elements.gameEstimatorResult.innerHTML = `
      <p><strong>Dificultad de desarrollo:</strong> ${escapeHtml(data.difficulty)}</p>
      <p><strong>Tiempo estimado:</strong> ${escapeHtml(data.timeEstimate)}</p>
      <p><strong>Complejidad:</strong> ${escapeHtml(data.complexity)}</p>
      <p><strong>Recomendacion:</strong> ${escapeHtml(data.recommendation)}</p>
    `;
    refreshResult(elements.gameEstimatorResult, "✨ La estimacion aparecera aqui cuando la generes.");
    saveHistoryEntry("Estimador de Juego", extractTextForCopy(elements.gameEstimatorResult));
  }

  function renderMonetizationIdeas(data) {
    if (!elements.monetizationIdeasResult) {
      return;
    }

    elements.monetizationIdeasResult.innerHTML = `
      <p><strong>Gamepasses recomendados:</strong></p>
      <ul>${data.gamepasses.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Productos de desarrollador:</strong></p>
      <ul>${data.developerProducts.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Recompensas premium:</strong></p>
      <ul>${data.premiumRewards.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Ideas de ingresos:</strong></p>
      <ul>${data.revenueIdeas.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    `;
    refreshResult(elements.monetizationIdeasResult, "✨ Las ideas de monetizacion apareceran aqui.");
    saveHistoryEntry("Ideas de Monetizacion", extractTextForCopy(elements.monetizationIdeasResult));
  }

  function renderPublicationChecklist(items) {
    if (!elements.publicationChecklistResult) {
      return;
    }

    elements.publicationChecklistResult.innerHTML = items
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    refreshResult(elements.publicationChecklistResult, "✨ El checklist aparecera aqui cuando lo generes.");
    saveHistoryEntry("Checklist de Publicacion", extractTextForCopy(elements.publicationChecklistResult));
  }

  function renderFeedbackReport(data) {
    if (!elements.feedbackReportResult) {
      return;
    }

    elements.feedbackReportResult.innerHTML = `
      <p><strong>Tipo:</strong> ${escapeHtml(data.type)}</p>
      <p><strong>Titulo:</strong> ${escapeHtml(data.title)}</p>
      <p><strong>Prioridad:</strong> ${escapeHtml(data.priority)}</p>
      <p><strong>Contacto:</strong> ${escapeHtml(data.contact)}</p>
      <p><strong>Descripcion:</strong></p>
      <p>${escapeHtml(data.description).replaceAll("\n", "<br>")}</p>
    `;
    refreshResult(elements.feedbackReportResult, "✨ El reporte aparecera aqui cuando lo generes.");
    saveHistoryEntry("Feedback y Bugs", extractTextForCopy(elements.feedbackReportResult));
  }

  function renderGamePassIdeas(items) {
    if (!elements.gamePassGeneratorResult) {
      return;
    }

    elements.gamePassGeneratorResult.innerHTML = `
      <ol>${items.map((item) => `
        <li>
          <strong>${escapeHtml(item.name)}</strong><br>
          Precio: ${escapeHtml(String(item.price))} Robux<br>
          Ventaja: ${escapeHtml(item.advantage)}<br>
          Balance: ${escapeHtml(item.balance)}
        </li>
      `).join("")}</ol>
    `;
    refreshResult(elements.gamePassGeneratorResult, "✨ Las ideas de Game Pass apareceran aqui.");
    saveHistoryEntry("Game Passes", extractTextForCopy(elements.gamePassGeneratorResult));
  }

  function renderThumbnailTitles(items) {
    if (!elements.thumbnailTitlesResult) {
      return;
    }

    elements.thumbnailTitlesResult.innerHTML = items
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    refreshResult(elements.thumbnailTitlesResult, "✨ Los titulos para miniaturas apareceran aqui.");
    saveHistoryEntry("Titulos de Thumbnail", extractTextForCopy(elements.thumbnailTitlesResult));
  }

  function renderCreatorDevEx(data) {
    if (!elements.creatorDevExResult) {
      return;
    }

    elements.creatorDevExResult.innerHTML = `
      <p><strong>USD estimados:</strong> ${escapeHtml(formatUsd(data.usd))}</p>
      <p><strong>EUR estimados:</strong> ${escapeHtml(formatEuro(data.eur))}</p>
      <p><strong>Aviso:</strong> ${escapeHtml(data.note)}</p>
    `;
    refreshResult(elements.creatorDevExResult, "✨ La estimacion DevEx aparecera aqui.");
    saveHistoryEntry("Calculadora DevEx", extractTextForCopy(elements.creatorDevExResult));
  }

  function renderUpdateData(data) {
    if (!elements.updateGeneratorResult) {
      return;
    }

    elements.updateGeneratorResult.innerHTML = `
      <p><strong>Titulo de actualizacion:</strong> ${escapeHtml(data.title)}</p>
      <p><strong>Lista de cambios:</strong></p>
      <ul>${data.changes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Texto para Discord:</strong></p>
      <p>${escapeHtml(data.discordText).replaceAll("\n", "<br>")}</p>
      <p><strong>Texto para Roblox:</strong></p>
      <p>${escapeHtml(data.robloxText).replaceAll("\n", "<br>")}</p>
    `;
    refreshResult(elements.updateGeneratorResult, "✨ La actualizacion aparecera aqui.");
    saveHistoryEntry("Generador de Actualizaciones", extractTextForCopy(elements.updateGeneratorResult));
  }

  function renderDailyRewards(data) {
    if (!elements.dailyRewardsResult) {
      return;
    }

    elements.dailyRewardsResult.innerHTML = `
      <ol>${data.map((item) => `<li><strong>Dia ${item.day}:</strong> ${escapeHtml(String(item.amount))} ${escapeHtml(item.reward)}</li>`).join("")}</ol>
      <p><strong>Nota:</strong> La progresion sube de forma suave y reserva el premio mas fuerte para el dia 7.</p>
    `;
    refreshResult(elements.dailyRewardsResult, "✨ La tabla de recompensas aparecera aqui.");
    saveHistoryEntry("Recompensas Diarias", extractTextForCopy(elements.dailyRewardsResult));
  }

  function renderCreatorMonetization(data) {
    if (!elements.creatorMonetizationResult) {
      return;
    }

    elements.creatorMonetizationResult.innerHTML = `
      <p><strong>Game Passes:</strong></p>
      <ul>${data.gamepasses.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Productos de desarrollador:</strong></p>
      <ul>${data.developerProducts.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Recompensas premium:</strong></p>
      <ul>${data.premiumRewards.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Consejos de monetizacion:</strong></p>
      <ul>${data.tips.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    `;
    refreshResult(elements.creatorMonetizationResult, "✨ El plan de monetizacion aparecera aqui.");
    saveHistoryEntry("Planificador de Monetizacion", extractTextForCopy(elements.creatorMonetizationResult));
  }

  function renderCreatorRoadmap(items) {
    if (!elements.creatorRoadmapResult) {
      return;
    }

    elements.creatorRoadmapResult.innerHTML = `
      <ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    `;
    refreshResult(elements.creatorRoadmapResult, "✨ El roadmap local aparecera aqui.");
    saveHistoryEntry("Centro de Feedback", extractTextForCopy(elements.creatorRoadmapResult));
  }

  function generateGameName() {
    if (!elements.gameNameResult || !elements.themeInput) {
      return;
    }

    const theme = normalizeTheme(elements.themeInput.value, "aventura");
    const generatedName = buildGeneratedName(theme);
    elements.gameNameResult.textContent = generatedName;
    refreshResult(elements.gameNameResult, "✨ El nombre generado aparecera aqui.");
    saveHistoryEntry("Nombre Rapido", generatedName);

    if (elements.aiGameNameInput && !elements.aiGameNameInput.value.trim()) {
      elements.aiGameNameInput.value = generatedName;
    }
  }

  function generateDescription() {
    if (!elements.descriptionResult) {
      return;
    }

    const gameIdea = elements.descriptionInput && elements.descriptionInput.value.trim()
      ? capitalizeWords(elements.descriptionInput.value)
      : elements.gameNameResult
        ? elements.gameNameResult.textContent
        : "Battle Arena X";
    const theme = normalizeTheme(
      (elements.aiDescriptionThemeInput && elements.aiDescriptionThemeInput.value) ||
      (elements.themeInput && elements.themeInput.value) ||
      gameIdea,
      "aventura"
    );
    const generated = generateDescriptionData(gameIdea, theme);
    elements.descriptionResult.textContent = generated.shortDescription;
    refreshResult(elements.descriptionResult, "✨ La descripcion rapida aparecera aqui.");
    saveHistoryEntry("Descripcion Rapida", generated.shortDescription);

    if (elements.aiGameNameInput && !elements.aiGameNameInput.value.trim()) {
      elements.aiGameNameInput.value = gameIdea;
    }
  }

  async function runGenerator(button, statusElement, successMessage, generatorFn, renderFn) {
    setButtonLoading(button, true);
    setStatus(statusElement, "Generando...", "loading");

    try {
      await wait(GENERATOR_DELAY_MS);
      renderFn(generatorFn());
      setStatus(statusElement, successMessage, "success");
    } catch (error) {
      console.error("Roblox Tools: error al generar contenido", error);
      setStatus(statusElement, "No se pudo generar el contenido. Intentalo de nuevo.", "error");
    } finally {
      setButtonLoading(button, false);
    }
  }

  async function generateAiNames() {
    const theme = normalizeTheme(
      (elements.aiThemeInput && elements.aiThemeInput.value) ||
      (elements.themeInput && elements.themeInput.value),
      "aventura"
    );

    await runGenerator(
      elements.generateAiNamesButton,
      elements.aiNameStatus,
      "Se generaron 10 nombres correctamente.",
      () => generateNameList(theme),
      renderAiNames
    );
  }

  async function generateAiDescription() {
    const gameName =
      (elements.aiGameNameInput && elements.aiGameNameInput.value.trim()) ||
      (elements.descriptionInput && elements.descriptionInput.value.trim()) ||
      (elements.gameNameResult && elements.gameNameResult.textContent.trim()) ||
      "Battle Arena X";
    const theme = normalizeTheme(
      (elements.aiDescriptionThemeInput && elements.aiDescriptionThemeInput.value) ||
      (elements.aiThemeInput && elements.aiThemeInput.value),
      "aventura"
    );

    await runGenerator(
      elements.generateAiDescriptionButton,
      elements.aiDescriptionStatus,
      "Descripcion generada correctamente.",
      () => generateDescriptionData(gameName, theme),
      renderAiDescription
    );
  }

  async function generateIdeaAi() {
    const theme = normalizeTheme(
      (elements.ideaThemeInput && elements.ideaThemeInput.value) ||
      (elements.aiThemeInput && elements.aiThemeInput.value) ||
      (elements.themeInput && elements.themeInput.value),
      "aventura"
    );
    const difficulty = elements.ideaDifficultyInput ? elements.ideaDifficultyInput.value || "media" : "media";
    const multiplayer = elements.ideaMultiplayerInput && elements.ideaMultiplayerInput.value === "no" ? "no" : "si";

    await runGenerator(
      elements.generateIdeaAiButton,
      elements.ideaAiStatus,
      "Idea de juego generada correctamente.",
      () => generateIdeaData(theme, difficulty, multiplayer),
      renderIdeaAi
    );
  }

  async function generateCodexPrompt() {
    const description =
      (elements.codexGameInput && elements.codexGameInput.value.trim()) ||
      (elements.ideaThemeInput && elements.ideaThemeInput.value.trim()) ||
      (elements.aiThemeInput && elements.aiThemeInput.value.trim()) ||
      (elements.themeInput && elements.themeInput.value.trim()) ||
      "juego de aventura en Roblox";

    await runGenerator(
      elements.generateCodexPromptButton,
      elements.codexPromptStatus,
      "Prompt para Codex generado correctamente.",
      () => generateCodexData(description),
      renderCodexPrompt
    );
  }

  async function generateGameEstimator() {
    const genre = elements.gameEstimatorGenreInput ? elements.gameEstimatorGenreInput.value : "";
    const players = elements.gameEstimatorPlayersInput ? elements.gameEstimatorPlayersInput.value : "";
    const monetization = elements.gameEstimatorMonetizationInput ? elements.gameEstimatorMonetizationInput.value : "";

    await runGenerator(
      elements.generateGameEstimatorButton,
      elements.gameEstimatorStatus,
      "Estimacion generada correctamente.",
      () => generateGameEstimatorData(genre, players, monetization),
      renderGameEstimator
    );
  }

  async function generateMonetizationIdeas() {
    const gameType = elements.monetizationTypeInput ? elements.monetizationTypeInput.value : "";

    await runGenerator(
      elements.generateMonetizationIdeasButton,
      elements.monetizationIdeasStatus,
      "Ideas de monetizacion generadas correctamente.",
      () => generateMonetizationIdeasData(gameType),
      renderMonetizationIdeas
    );
  }

  async function generatePublicationChecklistResult() {
    await runGenerator(
      elements.generatePublicationChecklistButton,
      elements.publicationChecklistStatus,
      "Checklist generado correctamente.",
      () => generatePublicationChecklist(),
      renderPublicationChecklist
    );
  }

  async function generateGamePassIdeas() {
    const gameType = elements.gamePassGeneratorTypeInput ? elements.gamePassGeneratorTypeInput.value : "";

    await runGenerator(
      elements.generateGamePassIdeasButton,
      elements.gamePassGeneratorStatus,
      "Game Passes generados correctamente.",
      () => generateGamePassIdeasData(gameType),
      renderGamePassIdeas
    );
  }

  async function generateThumbnailTitlesResult() {
    const theme = elements.thumbnailThemeInput ? elements.thumbnailThemeInput.value : "";

    await runGenerator(
      elements.generateThumbnailTitlesButton,
      elements.thumbnailTitlesStatus,
      "Titulos para thumbnails generados correctamente.",
      () => generateThumbnailTitles(theme),
      renderThumbnailTitles
    );
  }

  async function generateCreatorDevEx() {
    const robux = elements.creatorDevExInput ? elements.creatorDevExInput.value : "";

    await runGenerator(
      elements.generateCreatorDevExButton,
      elements.creatorDevExStatus,
      "Estimacion DevEx generada correctamente.",
      () => generateCreatorDevExData(robux),
      renderCreatorDevEx
    );
  }

  async function generateUpdateGenerator() {
    const gameName = elements.updateGeneratorGameInput ? elements.updateGeneratorGameInput.value : "";

    await runGenerator(
      elements.generateUpdateGeneratorButton,
      elements.updateGeneratorStatus,
      "Actualizacion generada correctamente.",
      () => generateUpdateData(gameName),
      renderUpdateData
    );
  }

  async function generateDailyRewardsResult() {
    await runGenerator(
      elements.generateDailyRewardsButton,
      elements.dailyRewardsStatus,
      "Recompensas diarias generadas correctamente.",
      () => generateDailyRewardsData(),
      renderDailyRewards
    );
  }

  async function generateCreatorMonetizationResult() {
    const gameType = elements.creatorMonetizationTypeInput ? elements.creatorMonetizationTypeInput.value : "";

    await runGenerator(
      elements.generateCreatorMonetizationButton,
      elements.creatorMonetizationStatus,
      "Plan de monetizacion generado correctamente.",
      () => generateCreatorMonetizationPlan(gameType),
      renderCreatorMonetization
    );
  }

  async function generateFeedbackReport() {
    await runGenerator(
      elements.generateFeedbackReportButton,
      elements.feedbackReportStatus,
      "Reporte generado correctamente.",
      () => generateFeedbackReportData(),
      renderFeedbackReport
    );
  }

  function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function openFeedbackAsBug() {
    if (elements.feedbackTypeInput) {
      elements.feedbackTypeInput.value = "Bug";
    }

    setStatus(elements.creatorFeedbackStatus, "Formulario de bug preparado abajo.", "success");
    scrollToSection("feedback-bugs");
  }

  function openFeedbackAsSuggestion() {
    if (elements.feedbackTypeInput) {
      elements.feedbackTypeInput.value = "Idea";
    }

    setStatus(elements.creatorFeedbackStatus, "Formulario de sugerencia preparado abajo.", "success");
    scrollToSection("feedback-bugs");
  }

  function viewCreatorRoadmap() {
    renderCreatorRoadmap(generateCreatorRoadmap());
    setStatus(elements.creatorFeedbackStatus, "Roadmap local cargado correctamente.", "success");
  }

  function clearLocalHistory() {
    if (writeStoredJson(HISTORY_STORAGE_KEY, [])) {
      renderLocalHistory([]);
      setStatus(elements.historyStatus, "Historial local borrado correctamente.", "success");
      showToast("Historial local borrado");
      return;
    }

    setStatus(elements.historyStatus, "No se pudo borrar el historial local.", "error");
  }

  function openGithubIssue() {
    const report = generateFeedbackReportData();
    const issueUrl = `${GITHUB_REPO_URL}?title=${encodeURIComponent(report.title)}&body=${encodeURIComponent(report.body)}&labels=${encodeURIComponent(report.type)}`;

    if (typeof window.open === "function") {
      window.open(issueUrl, "_blank", "noopener,noreferrer");
      showToast("Issue preparado en GitHub");
      return;
    }

    showToast("No se pudo abrir GitHub");
  }

  function extractTextForCopy(element) {
    if (!element) {
      return "";
    }

    if (element.tagName === "OL" || element.tagName === "UL") {
      return [...element.querySelectorAll("li")]
        .map((item, index) => `${index + 1}. ${item.textContent.trim()}`)
        .join("\n");
    }

    return element.innerText ? element.innerText.trim() : element.textContent.trim();
  }

  async function copyTextFromElement(elementId, button) {
    const element = getElement(elementId, false);

    if (!element) {
      console.error(`Roblox Tools: no existe el objetivo de copia #${elementId}`);
      showToast("No se pudo copiar");
      return;
    }

    const text = extractTextForCopy(element);
    const originalLabel = button ? button.textContent : "";

    if (!text) {
      showToast("No hay contenido para copiar");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      if (button) {
        button.textContent = "✅ Copiado";
        button.classList.add("is-copied");
      }
      animateResult(element);
      showToast("Copiado al portapapeles");
    } catch (error) {
      console.error("Roblox Tools: no se pudo copiar al portapapeles", error);
      if (button) {
        button.textContent = "⚠️ No disponible";
      }
      showToast("No se pudo copiar");
    }

    if (button) {
      window.setTimeout(() => {
        button.textContent = originalLabel;
        button.classList.remove("is-copied");
      }, 1400);
    }
  }

  function syncThemeInputs() {
    const fallbackTheme = elements.themeInput ? elements.themeInput.value.trim() : "";

    if (!fallbackTheme) {
      return;
    }

    if (elements.aiThemeInput && !elements.aiThemeInput.value.trim()) {
      elements.aiThemeInput.value = fallbackTheme;
    }

    if (elements.ideaThemeInput && !elements.ideaThemeInput.value.trim()) {
      elements.ideaThemeInput.value = fallbackTheme;
    }
  }

  function registerEvents() {
    addSafeListener(elements.robuxInput, "input", updateRobuxToEuro, "#robuxInput");
    addSafeListener(elements.eurInput, "input", updateEuroToRobux, "#eurInput");
    addSafeListener(elements.gamePassInput, "input", updateCommission, "#gamePassInput");
    addSafeListener(elements.devexRobuxInput, "input", updateDevEx, "#devexRobuxInput");
    addSafeListener(elements.devexUsdInput, "input", updateDevEx, "#devexUsdInput");
    addSafeListener(elements.salesCountInput, "input", updateSalesEarnings, "#salesCountInput");
    addSafeListener(elements.salesPriceInput, "input", updateSalesEarnings, "#salesPriceInput");
    addSafeListener(elements.salesCommissionInput, "input", updateSalesEarnings, "#salesCommissionInput");
    addSafeListener(elements.premiumPlayersInput, "input", updatePremiumPayout, "#premiumPlayersInput");
    addSafeListener(elements.premiumMinutesInput, "input", updatePremiumPayout, "#premiumMinutesInput");
    addSafeListener(elements.premiumRateInput, "input", updatePremiumPayout, "#premiumRateInput");
    addSafeListener(elements.goalRobuxInput, "input", updateGoalSales, "#goalRobuxInput");
    addSafeListener(elements.goalPriceInput, "input", updateGoalSales, "#goalPriceInput");
    addSafeListener(elements.goalCommissionInput, "input", updateGoalSales, "#goalCommissionInput");
    addSafeListener(elements.themeInput, "input", syncThemeInputs, "#themeInput");
    addSafeListener(elements.generateNameButton, "click", generateGameName, "#generateNameButton");
    addSafeListener(elements.generateDescriptionButton, "click", generateDescription, "#generateDescriptionButton");
    addSafeListener(elements.generateAiNamesButton, "click", generateAiNames, "#generateAiNamesButton");
    addSafeListener(elements.generateAiDescriptionButton, "click", generateAiDescription, "#generateAiDescriptionButton");
    addSafeListener(elements.generateIdeaAiButton, "click", generateIdeaAi, "#generateIdeaAiButton");
    addSafeListener(elements.generateGameEstimatorButton, "click", generateGameEstimator, "#generateGameEstimatorButton");
    addSafeListener(elements.generateMonetizationIdeasButton, "click", generateMonetizationIdeas, "#generateMonetizationIdeasButton");
    addSafeListener(elements.generatePublicationChecklistButton, "click", generatePublicationChecklistResult, "#generatePublicationChecklistButton");
    addSafeListener(elements.generateGamePassIdeasButton, "click", generateGamePassIdeas, "#generateGamePassIdeasButton");
    addSafeListener(elements.generateThumbnailTitlesButton, "click", generateThumbnailTitlesResult, "#generateThumbnailTitlesButton");
    addSafeListener(elements.generateCreatorDevExButton, "click", generateCreatorDevEx, "#generateCreatorDevExButton");
    addSafeListener(elements.generateUpdateGeneratorButton, "click", generateUpdateGenerator, "#generateUpdateGeneratorButton");
    addSafeListener(elements.generateDailyRewardsButton, "click", generateDailyRewardsResult, "#generateDailyRewardsButton");
    addSafeListener(elements.generateCreatorMonetizationButton, "click", generateCreatorMonetizationResult, "#generateCreatorMonetizationButton");
    addSafeListener(elements.generateFeedbackReportButton, "click", generateFeedbackReport, "#generateFeedbackReportButton");
    addSafeListener(elements.clearLocalHistoryButton, "click", clearLocalHistory, "#clearLocalHistoryButton");
    addSafeListener(elements.openGithubIssueButton, "click", openGithubIssue, "#openGithubIssueButton");
    addSafeListener(elements.creatorReportBugButton, "click", openFeedbackAsBug, "#creatorReportBugButton");
    addSafeListener(elements.creatorSuggestToolButton, "click", openFeedbackAsSuggestion, "#creatorSuggestToolButton");
    addSafeListener(elements.creatorViewRoadmapButton, "click", viewCreatorRoadmap, "#creatorViewRoadmapButton");
    addSafeListener(elements.generateCodexPromptButton, "click", generateCodexPrompt, "#generateCodexPromptButton");
    addSafeListener(elements.installAppButton, "click", async () => {
      if (!deferredInstallPrompt) {
        showToast("Instalable desde el navegador");
        setInstallButtonState("unavailable");
        setInstallAvailability(true, INSTALL_STATUS_MESSAGES.unavailable);
        return;
      }

      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;

      if (choice && choice.outcome === "accepted") {
        showToast("Instalacion iniciada");
      } else {
        showToast("Instalacion cancelada");
      }

      deferredInstallPrompt = null;
      setInstallButtonState("unavailable");
      setInstallAvailability(true, INSTALL_STATUS_MESSAGES.unavailable);
    }, "#installAppButton");

    document.querySelectorAll("[data-copy-target]").forEach((button) => {
      addSafeListener(button, "click", () => {
        copyTextFromElement(button.dataset.copyTarget, button);
      }, `[data-copy-target="${button.dataset.copyTarget}"]`);
    });

    document.querySelectorAll("[data-launch-check]").forEach((input) => {
      addSafeListener(input, "change", saveLaunchChecklistState, `[data-launch-check="${input.dataset.launchCheck}"]`);
    });
  }

  function initializeResultStates() {
    const emptyMessages = [
      [elements.robuxToEurResult, "💡 Introduce una cantidad de Robux para ver la conversion."],
      [elements.eurToRobuxResult, "💡 Introduce un presupuesto en euros para estimar Robux."],
      [elements.commissionResult, "💡 Escribe un precio para calcular la ganancia del creador."],
      [elements.devexUsdResult, "💡 Introduce Robux para ver la conversion aproximada a USD."],
      [elements.devexRobuxResult, "💡 Introduce USD para estimar cuantos Robux necesitas."],
      [elements.salesEarningsResult, "💡 Completa ventas y precio para ver tu ganancia neta."],
      [elements.premiumPayoutResult, "💡 Ajusta jugadores, tiempo y payout para ver la estimacion."],
      [elements.goalSalesResult, "💡 Completa objetivo, precio y comision para calcular ventas."],
      [elements.gameNameResult, "✨ El nombre generado aparecera aqui."],
      [elements.descriptionResult, "✨ La descripcion rapida aparecera aqui."],
      [elements.aiNamesResult, "✨ Genera una tanda de nombres para ver ideas aqui."],
      [elements.aiDescriptionResult, "✨ La descripcion aparecera aqui cuando la generes."],
      [elements.ideaAiResult, "✨ Tu concepto de juego aparecera aqui."],
      [elements.gameEstimatorResult, "✨ La estimacion aparecera aqui cuando la generes."],
      [elements.monetizationIdeasResult, "✨ Las ideas de monetizacion apareceran aqui."],
      [elements.publicationChecklistResult, "✨ El checklist aparecera aqui cuando lo generes."],
      [elements.gamePassGeneratorResult, "✨ Las ideas de Game Pass apareceran aqui."],
      [elements.thumbnailTitlesResult, "✨ Los titulos para miniaturas apareceran aqui."],
      [elements.creatorDevExResult, "✨ La estimacion DevEx aparecera aqui."],
      [elements.updateGeneratorResult, "✨ La actualizacion aparecera aqui."],
      [elements.dailyRewardsResult, "✨ La tabla de recompensas aparecera aqui."],
      [elements.creatorMonetizationResult, "✨ El plan de monetizacion aparecera aqui."],
      [elements.creatorRoadmapResult, "✨ El roadmap local aparecera aqui."],
      [elements.localHistoryResult, "✨ Tus ultimos 10 resultados generados apareceran aqui."],
      [elements.feedbackReportResult, "✨ El reporte aparecera aqui cuando lo generes."],
      [elements.codexPromptResult, "✨ El plan tecnico aparecera aqui cuando lo generes."]
    ];

    emptyMessages.forEach(([element, message]) => {
      updateEmptyState(element, message);
    });
  }

  function init() {
    applyAppVersion();
    setInstallButtonState("loading");
    setInstallAvailability(true, INSTALL_STATUS_MESSAGES.loading);
    initializeResultStates();
    updateRobuxToEuro();
    updateEuroToRobux();
    updateCommission();
    updateDevEx();
    updateSalesEarnings();
    updatePremiumPayout();
    updateGoalSales();
    generateGameName();
    generateDescription();
    renderAiNames(generateNameList("aventura"));
    renderAiDescription(generateDescriptionData("Battle Arena X", "pvp futurista"));
    renderIdeaAi(generateIdeaData("supervivencia cooperativa", "media", "si"));
    renderGameEstimator(generateGameEstimatorData("simulador", 12, "gamepasses VIP y boosts"));
    renderMonetizationIdeas(generateMonetizationIdeasData("roleplay"));
    renderPublicationChecklist(generatePublicationChecklist());
    renderGamePassIdeas(generateGamePassIdeasData("simulador"));
    renderThumbnailTitles(generateThumbnailTitles("terror"));
    renderCreatorDevEx(generateCreatorDevExData(100000));
    renderUpdateData(generateUpdateData("Battle Arena X"));
    renderDailyRewards(generateDailyRewardsData());
    renderCreatorMonetization(generateCreatorMonetizationPlan("roleplay"));
    renderCreatorRoadmap(generateCreatorRoadmap());
    renderFeedbackReport(generateFeedbackReportData());
    renderCodexPrompt(generateCodexData("juego de supervivencia cooperativa con crafting, base compartida y progresion por zonas"));
    loadLaunchChecklistState();
    renderLocalHistory();
    if (canUseLocalStorage()) {
      setStatus(elements.launchChecklistStatus, "Checklist local listo para guardarse.", "success");
      setStatus(elements.historyStatus, "Historial local disponible.", "success");
    } else {
      setStatus(elements.launchChecklistStatus, "El almacenamiento local no esta disponible en este navegador.", "error");
      setStatus(elements.historyStatus, "El historial local no esta disponible en este navegador.", "error");
    }
    registerEvents();
    isBootstrapping = false;
    console.log("Roblox Tools iniciado correctamente");
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    setInstallButtonState("ready");
    setInstallAvailability(true, INSTALL_STATUS_MESSAGES.ready);
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    setInstallButtonState("installed");
    setInstallAvailability(true, INSTALL_STATUS_MESSAGES.installed);
    showToast("Aplicacion instalada");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        await navigator.serviceWorker.register("./service-worker.js");

        if (isStandaloneMode()) {
          setInstallButtonState("installed");
          setInstallAvailability(true, INSTALL_STATUS_MESSAGES.installed);
          return;
        }

        setInstallButtonState("unavailable");
        setInstallAvailability(true, INSTALL_STATUS_MESSAGES.unavailable);
      } catch (error) {
        console.error("Roblox Tools: no se pudo registrar el service worker", error);
        setInstallButtonState("unavailable");
        setInstallAvailability(true, "No se pudo preparar el modo offline en este navegador.");
      }
    });
  } else {
    setInstallButtonState("unavailable");
    setInstallAvailability(true, "Este navegador no soporta service workers.");
  }

  init();
});
