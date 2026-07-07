// ==========================================================================
// 1. GLOBAL CORE STORAGE STORAGE VAULT KEYS
// ==========================================================================
const STORAGE_KEY_MAIN = "gravitas_main_thought";
const STORAGE_KEY_HISTORY = "gravitas_history_stream";
const STORAGE_KEY_THEME = "gravitas_user_theme";

// ==========================================================================
// 2. THE 21-DAY MATRIX CORE INSIGHT DATA BANK
// ==========================================================================
const INSIGHT_BANK = [
    { text: "The value of a utility is not in its baseline possession, but in how efficiently its marginal returns condition your execution.", tag: "#economics" },
    { text: "In perfect competition, individual noise is irrelevant. Markets, like minds, clear efficiently only when extraneous variables are manually compressed.", tag: "#economics" },
    { text: "Consumption functions reveal behavior. If your marginal propensity to consume data outpaces your internal reflection, your creative reserves face systematic inflation.", tag: "#economics" },
    { text: "Keynesian animal spirits aren't just market drivers; they are internal impulses to action. When logic stalls, momentum must be manually generated.", tag: "#economics" },
    { text: "Value is subjective, but time is absolute. Calibrate your daily allocations like a scarce resource facing infinite demand.", tag: "#economics" },
    { text: "Diminishing marginal utility applies to information. Beyond a certain threshold, continuous reading yields negative intellectual returns.", tag: "#economics" },
    { text: "Equilibrium is never static; it is a continuous series of aggressive manual corrections against chaotic internal forces.", tag: "#economics" },
    { text: "Observe the world through a fixed focal length. Stripping away the digital zoom forces you to compositionally manipulate your physical position.", tag: "#cinematic" },
    { text: "Chasing deep shadows and golden ratios requires patience. The most striking visual narratives are defined entirely by what you choose to leave unlit.", tag: "#cinematic" },
    { text: "Grain isn't a defect; it's texture. Lean into the imperfections of your current framework—they give your narrative its authentic contrast.", tag: "#cinematic" },
    { text: "Golden hour lighting is fleeting for a reason. High-impact execution relies on identifying and striking during narrow windows of absolute clarity.", tag: "#cinematic" },
    { text: "A dramatic shadow requires a powerful light source. Do not run from friction; use it to frame the true depth of your perspective.", tag: "#cinematic" },
    { text: "Expose for the highlights and let the shadows fall where they may. Protect the core details of your primary objective at all costs.", tag: "#cinematic" },
    { text: "Every frame tells a story based on what it excludes. Severe minimalism in your workspace removes the elements that dilute your focus.", tag: "#cinematic" },
    { text: "True mental conditioning is not about acquiring continuous information; it is about establishing severe intellectual boundaries against trivial noise.", tag: "#philosophy" },
    { text: "He who has a clear 'why' to live can bear almost any 'how'. Intentionality turns passive survival into structural dominance.", tag: "#philosophy" },
    { text: "Writing is the ultimate manual override for a cluttered brain. Forcing your thoughts into syntax strips away their emotional distortion.", tag: "#philosophy" },
    { text: "Gravitas is built in quiet intervals of deep preparation, not in loud rooms of shallow projection. True weight speaks softly.", tag: "#philosophy" },
    { text: "Do not let your tools think for you. From your system configurations to your mental frameworks, retain strict manual control.", tag: "#philosophy" },
    { text: "The mind adapts to whatever constraints you forge for it. Impose high standards, and your execution will naturally adjust to meet the load.", tag: "#philosophy" },
    { text: "An unexamined day is a lost metric. Review your historical output in the arsenal to chart your baseline velocity.", tag: "#philosophy" }
];

// ==========================================================================
// 3. CORE ROUTER & THEME INITIALIZATION
// ==========================================================================
window.addEventListener("DOMContentLoaded", () => {
    // Check local memory for light/dark preference
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        updateToggleButtonText(true);
    }

    // Bind event handler for theme toggle button click
    const themeToggleBtn = document.getElementById("themeToggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const isLightingUp = document.body.classList.toggle("light-theme");
            localStorage.setItem(STORAGE_KEY_THEME, isLightingUp ? "light" : "dark");
            updateToggleButtonText(isLightingUp);
        });
    }

    // Safely execute routing logic based on current page context
    if (document.querySelector(".page-home")) {
        initHomeEngine();
    } else if (document.querySelector(".page-reference")) {
        initReferenceEngine();
    } else if (document.querySelector(".page-arsenal")) {
        initArsenalEngine();
    }
});

function updateToggleButtonText(isLight) {
    const btn = document.getElementById("themeToggle");
    if (btn) {
        btn.innerText = isLight ? "Dark Mode" : "Light Mode";
    }
}

// ==========================================================================
// 4. ROUTE MODULES
// ==========================================================================
function initHomeEngine() {
    const thoughtInput = document.getElementById("thoughtInput");
    const tagInput = document.getElementById("tagInput");
    const submitBtn = document.getElementById("submitBtn");
    const mainThought = document.getElementById("mainThought");
    const mainDate = document.getElementById("mainDate");
    const mainTag = document.getElementById("mainTag");

    const homeRefDate = document.getElementById("homeRefDate");
    const homeRefText = document.getElementById("homeRefText");
    const homeRefTag = document.getElementById("homeRefTag");

    // Pull calendar parameters for today's dynamic focus drive
    const today = new Date();
    const baseDayTimestamp = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));
    const insightIndex = ((baseDayTimestamp % INSIGHT_BANK.length) + INSIGHT_BANK.length) % INSIGHT_BANK.length;
    const todayInsight = INSIGHT_BANK[insightIndex];
    
    if (homeRefDate && homeRefText && homeRefTag) {
        homeRefDate.innerText = `${getFormattedDate(today)} // TODAY'S REFRESH`;
        homeRefText.innerText = `"${todayInsight.text}"`;
        homeRefTag.innerText = todayInsight.tag;
    }

    // Load user's latest active personal entry canvas if available
    const currentMain = JSON.parse(localStorage.getItem(STORAGE_KEY_MAIN));
    if (currentMain && mainThought && mainDate && mainTag) {
        mainThought.innerText = `"${currentMain.text}"`;
        mainDate.innerText = currentMain.date;
        mainTag.innerText = currentMain.tag;
    }

    if (submitBtn) {
        submitBtn.addEventListener("click", () => {
            const rawText = thoughtInput.value.trim();
            if (!rawText) return alert("Your thought canvas cannot be empty.");

            const activeTag = tagInput.value;
            const currentTimestamp = getFormattedDate(new Date());

            const oldMain = JSON.parse(localStorage.getItem(STORAGE_KEY_MAIN));
            if (oldMain) {
                let historyList = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY)) || [];
                historyList.unshift(oldMain);
                localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(historyList));
            }

            const newMainItem = { text: rawText, tag: `#${activeTag}`, date: currentTimestamp };
            localStorage.setItem(STORAGE_KEY_MAIN, JSON.stringify(newMainItem));

            thoughtInput.value = "";
            mainThought.innerText = `"${newMainItem.text}"`;
            mainDate.innerText = newMainItem.date;
            mainTag.innerText = newMainItem.tag;
        });
    }
}

function initReferenceEngine() {
    const referenceHero = document.getElementById("referenceHero");
    const referenceStack = document.getElementById("referenceStack");
    if (!referenceHero || !referenceStack) return;

    const today = new Date();
    const baseDayTimestamp = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));

    referenceHero.innerHTML = "";
    referenceStack.innerHTML = "";

    for (let i = 0; i < 6; i++) {
        const targetDateObj = new Date(today.getTime() - (i * 24 * 60 * 60 * 1000));
        const computedTimestamp = baseDayTimestamp - i;
        
        const insightIndex = ((computedTimestamp % INSIGHT_BANK.length) + INSIGHT_BANK.length) % INSIGHT_BANK.length;
        const selectedInsight = INSIGHT_BANK[insightIndex];
        const dateLabel = getFormattedDate(targetDateObj);

        if (i === 0) {
            referenceHero.innerHTML = `
                <div class="reference-card-hero">
                    <div class="ref-meta">${dateLabel} // PRIORITY FOCUS</div>
                    <p class="ref-content">"${selectedInsight.text}"</p>
                    <div class="ref-footer">
                        <span class="ref-tag">${selectedInsight.tag}</span>
                    </div>
                </div>
            `;
        } else {
            const historyCard = document.createElement("div");
            historyCard.className = "reference-card-sub";
            historyCard.innerHTML = `
                <div class="ref-meta">${dateLabel} // PAST DRIVE</div>
                <p class="ref-content">"${selectedInsight.text}"</p>
                <div class="ref-footer">
                    <span class="ref-tag">${selectedInsight.tag}</span>
                </div>
            `;
            referenceStack.appendChild(historyCard);
        }
    }
}

function initArsenalEngine() {
    const archiveGrid = document.getElementById("archiveGrid");
    if (!archiveGrid) return;

    const historyList = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY)) || [];
    archiveGrid.innerHTML = "";

    if (historyList.length === 0) {
        archiveGrid.innerHTML = `<div class="card-snippet" style="color:var(--text-muted); grid-column: 1/-1;">The Arsenal archive is currently empty. Cast entries from your Home workspace to build your history log.</div>`;
        return;
    }

    historyList.forEach(item => {
        const cardElement = document.createElement("div");
        cardElement.className = "archive-card";
        cardElement.innerHTML = `
            <span class="card-date">${item.date}</span>
            <p class="card-snippet">${item.text}</p>
            <span class="card-tag">${item.tag}</span>
        `;
        archiveGrid.appendChild(cardElement);
    });
}

function getFormattedDate(dateObj) {
    const day = String(dateObj.getDate()).padStart(2, '0');
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const monthStr = months[dateObj.getMonth()];
    const year = dateObj.getFullYear();
    return `ENTRY_${day} // ${monthStr} ${year}`;
}