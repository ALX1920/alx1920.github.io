/* Efecto Matrix (lluvia de números), con caídas de "malware" en rojo */
(() => {
    const canvas = document.getElementById("matrix");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const content = document.querySelector(".content");
    const dangerOverlay = document.getElementById("danger-overlay");

    const letters = "01";
    const fontSize = 32;
    const FRAME_MS = 75; // velocidad de la lluvia (~13 fps, efecto "retro")

    // Tamaño lógico en px CSS (el canvas real se escala por devicePixelRatio)
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];

    // Columnas actualmente marcadas como "malware" (caen en rojo y más lento)
    const malwareColumns = new Set();
    const MALWARE_SPEED = 0.35; // más lento que la caída normal (1 por frame)

    function setup() {
        const dpr = window.devicePixelRatio || 1;
        width = window.innerWidth;
        height = window.innerHeight;
        // Resolución real multiplicada por el DPR para que se vea nítido en Retina
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        columns = Math.floor(width / fontSize);
        drops = Array.from({ length: columns }, () => Math.random() * -100);
        malwareColumns.clear();
    }

    function draw() {
        // Fondo semitransparente para el efecto de estela
        ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
        ctx.fillRect(0, 0, width, height);
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const isMalware = malwareColumns.has(i);
            const text = letters[Math.floor(Math.random() * letters.length)];

            ctx.fillStyle = isMalware
                ? "#ff0033"
                : (Math.random() > 0.96 ? "#66ff99" : "#00ff55");

            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > height && Math.random() > 0.975) {
                drops[i] = 0;
                if (isMalware) malwareColumns.delete(i);
            }

            drops[i] += isMalware ? MALWARE_SPEED : 1;
        }
    }

    // requestAnimationFrame se pausa solo cuando la pestaña no está visible
    // (ahorra batería); se limita a un frame cada FRAME_MS.
    let rafId = null;
    let lastFrame = 0;

    function loop(time) {
        rafId = requestAnimationFrame(loop);
        if (time - lastFrame < FRAME_MS) return;
        lastFrame = time;
        draw();
    }

    // Ciclo de tiempos entre caídas de malware: 10s -> 25s -> 15s -> se reinicia
    const CYCLE_DELAYS = [10000, 25000, 15000];
    let cycleIndex = 0;
    let malwareTimer = null;

    // Qué % de columnas cae en rojo por nivel.
    // La duración del glitch la define el CSS (animations.css).
    const LEVELS = {
        1: { percent: 0.35 }, // caída normal — 35% de los números
        2: { percent: 0.50 }, // más suspenso — 50% de los números
        3: { percent: 0.90 }  // alarmante — 90% de los números
    };

    // Agrega una clase y la quita cuando termina su animación CSS,
    // así JS y CSS no tienen que repetir las mismas duraciones.
    function playAnimation(el, className) {
        el.classList.add(className);
        const onEnd = (e) => {
            if (e.target !== el) return; // ignora animaciones de los hijos (burbujean)
            el.classList.remove(className);
            el.removeEventListener("animationend", onEnd);
            el.removeEventListener("animationcancel", onEnd);
        };
        el.addEventListener("animationend", onEnd);
        // animationcancel: p. ej. si se activa "reducir movimiento" a la mitad
        el.addEventListener("animationcancel", onEnd);
    }

    // Elige `count` columnas distintas al azar (Fisher-Yates)
    function pickRandomColumns(count) {
        const indices = Array.from({ length: columns }, (_, i) => i);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        return indices.slice(0, count);
    }

    function triggerMalware() {
        // Si la pestaña está oculta nadie lo ve: se pospone sin avanzar el ciclo
        if (document.hidden) {
            scheduleMalware();
            return;
        }

        const level = cycleIndex + 1;
        const { percent } = LEVELS[level];
        const count = Math.min(columns, Math.max(1, Math.round(columns * percent)));
        pickRandomColumns(count).forEach((i) => malwareColumns.add(i));

        if (content) playAnimation(content, `glitch-${level}`);
        if (dangerOverlay && level >= 2) playAnimation(dangerOverlay, `level-${level}`);

        cycleIndex = (cycleIndex + 1) % CYCLE_DELAYS.length;
        scheduleMalware();
    }

    function scheduleMalware() {
        malwareTimer = setTimeout(triggerMalware, CYCLE_DELAYS[cycleIndex]);
    }

    function start() {
        if (rafId === null) rafId = requestAnimationFrame(loop);
        if (malwareTimer === null) scheduleMalware();
    }

    function stop() {
        cancelAnimationFrame(rafId);
        rafId = null;
        clearTimeout(malwareTimer);
        malwareTimer = null;
        malwareColumns.clear();
        ctx.clearRect(0, 0, width, height);
    }

    // Respeta la preferencia de menos movimiento, también si cambia en vivo
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.addEventListener("change", (e) => (e.matches ? stop() : start()));

    setup();
    if (!reduceMotion.matches) start();

    let resizeTimeout;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(setup, 150);
    });
})();
