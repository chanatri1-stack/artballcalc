// ====================================================================
// ==================== АВТОПЕРЕКЛЮЧЕНИЕ ДЕНЬ / НОЧЬ ===================
// ====================================================================
var THEME_NIGHT_START = 21;   // 21:00
var THEME_NIGHT_END   = 7;    // 07:00

// null = автоматически по часам; true/false = ручной выбор кнопкой
var nightModeManual = null;

function computeNightState() {
    var h = new Date().getHours();
    var auto = (h >= THEME_NIGHT_START || h < THEME_NIGHT_END);
    return (nightModeManual === null) ? auto : nightModeManual;
}

function applyDayNightTheme() {
    var night = computeNightState();
    var bodyEl = document.body;

    // Add theme-switching class for instant transition, then toggle night-theme,
    // then remove theme-switching after requestAnimationFrame
    if (bodyEl.classList.contains('night-theme') !== night) {
        bodyEl.classList.add('theme-switching');
        bodyEl.classList.toggle('night-theme', night);
        // Remove theme-switching after next animation frame to allow instant toggle
        requestAnimationFrame(() => {
            bodyEl.classList.remove('theme-switching');
        });
    } else {
        // If no transition needed, just toggle directly
        bodyEl.classList.toggle('night-theme', night);
    }

    var nightEl = document.getElementById('bg-night');
    var dayEl   = document.getElementById('bg-day');
    if (nightEl) nightEl.style.opacity = night ? '1' : '0';
    if (dayEl)   dayEl.style.opacity   = night ? '0' : '1';

    // Тумблер всегда отражает фактическое состояние темы,
    // в том числе когда ночная тема включена автоматически (21:00-07:00)
    var toggleEl = document.getElementById('night-mode-toggle');
    if (toggleEl) toggleEl.checked = night;
}

/* Кнопка-переключатель "Ночная тема" (по выбору пользователя, только на текущий сеанс) */
var nightToggle = document.getElementById('night-mode-toggle');
if (nightToggle) {
    nightToggle.addEventListener('change', function () {
        nightModeManual = nightToggle.checked ? true : false;
        applyDayNightTheme();
    });
}

// Проверка сразу при загрузке и далее каждые 30 секунд
applyDayNightTheme();
setInterval(applyDayNightTheme, 30000);

// Обновление при возвращении вкладки в активное состояние
document.addEventListener('visibilitychange', function () {
    if (!document.hidden) applyDayNightTheme();
});
// ====================================================================