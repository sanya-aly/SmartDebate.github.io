// ============================================
// SMARTDEBATE - HOME PAGE JS
// src/pages/home/home.js
// CRUD + Search/Filter + String Methods + Object Methods
// ============================================

import { debatesArray, nextId as baseNextId } from "../../database/debateData.js";
import { initTheme, toggleTheme } from "../../constants/themeConstants.js";

// Local copy of debates array so we can modify it
let debates = [...debatesArray];
let nextId = baseNextId;

// ============================================
// TASK 6: 10 STRING METHODS UTILITY FUNCTIONS
// Used in search, display, and data cleaning
// ============================================

// 1. toUpperCase() - topic badge mein
const formatTopic = (topic) => topic.toUpperCase();

// 2. toLowerCase() - search mein compare karne ke liye
const searchLower = (text) => text.toLowerCase();

// 3. trim() - form input clean karne ke liye
const cleanInput = (input) => input.trim();

// 4. includes() - keyword search ke liye
const containsKeyword = (text, keyword) => text.toLowerCase().includes(keyword.toLowerCase());

// 5. replace() - description mein special chars clean karna
const cleanDescription = (text) => text.replace(/[^a-zA-Z0-9 .,!?'-]/g, "");

// 6. slice() - title ko short karna cards mein
const shortTitle = (title, len = 35) => title.length > len ? title.slice(0, len) + "..." : title;

// 7. split() - author name ke parts nikalna
const getFirstName = (fullName) => fullName.trim().split(" ")[0];

// 8. startsWith() - filter karna ke title A-M se shuru ho
const startsWithLetter = (title, letter) => title.toUpperCase().startsWith(letter.toUpperCase());

// 9. padStart() - ID ko 3 digit format mein
const formatId = (id) => String(id).padStart(3, "0");

// 10. indexOf() - check karna ke keyword kahan hai
const keywordPosition = (text, keyword) => text.toLowerCase().indexOf(keyword.toLowerCase());

// ============================================
// TASK 5: OBJECT CRUD METHODS
// ============================================

// Object.keys() - debate ki saari keys nikalna
const getDebateKeys = (debate) => Object.keys(debate);

// Object.values() - debate ki saari values nikalna
const getDebateValues = (debate) => Object.values(debate);

// Object.entries() - key-value pairs nikalna
const getDebateEntries = (debate) => Object.entries(debate);

// Object.assign() - debate copy/update karna
const updateDebateObject = (original, updates) => Object.assign({}, original, updates);

// delete operator - property hatana (agar zarurat ho)
const removeProperty = (obj, key) => {
    const copy = { ...obj };
    delete copy[key];
    return copy;
};

// hasOwnProperty - check karna ke property exist karti hai
const hasProperty = (obj, key) => obj.hasOwnProperty(key);

// ============================================
// DISPLAY DEBATES USING Array.map()
// ============================================

const displayDebates = (list = debates) => {
    const container = document.getElementById("debatesContainer");
    const noMsg = document.getElementById("noDebatesMessage");
    const countEl = document.getElementById("debateCount");

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = "";
        if (noMsg) noMsg.style.display = "block";
        if (countEl) countEl.textContent = "0";
        return;
    }

    if (noMsg) noMsg.style.display = "none";
    if (countEl) countEl.textContent = list.length;

    // Array.map() - har debate ko card mein convert karna
    const cards = list.map(debate => {
        const statusColor = debate.status === "Active"
            ? "bg-green-600/20 text-green-400 border border-green-500/30"
            : "bg-red-600/20 text-red-400 border border-red-500/30";

        const diffColor = debate.difficulty === "Beginner"
            ? "bg-green-600/20 text-green-400"
            : debate.difficulty === "Advanced"
            ? "bg-red-600/20 text-red-400"
            : "bg-blue-600/20 text-blue-400";

        const trendBadge = debate.trending
            ? `<span class="text-xs px-2 py-1 bg-orange-600/30 text-orange-400 rounded-full">🔥 Trending</span>`
            : "";

        // String methods being used in display:
        const displayTitle = shortTitle(debate.title, 40);        // slice()
        const displayTopic = formatTopic(debate.topic);            // toUpperCase()
        const firstName = getFirstName(debate.author);             // split()
        const debateIdFormatted = formatId(debate.id);             // padStart()

        return `
            <div class="glass theme-card rounded-xl p-6 border border-purple-500/20 card-hover">
                <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                        <p class="text-xs text-slate-500 mb-1">#${debateIdFormatted}</p>
                        <h3 class="font-bold text-lg text-cyan-300 mb-2">${displayTitle}</h3>
                        <div class="flex flex-wrap gap-2 mb-2">
                            <span class="text-xs px-2 py-1 bg-purple-600/20 text-purple-400 rounded-full">${displayTopic}</span>
                            <span class="text-xs px-2 py-1 ${diffColor} rounded-full">${debate.difficulty}</span>
                            ${trendBadge}
                        </div>
                    </div>
                    <span class="text-xs px-3 py-1 rounded-full ${statusColor} font-semibold ml-2">${debate.status}</span>
                </div>

                <p class="text-slate-400 text-sm mb-4">${debate.description}</p>

                <div class="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-4 pb-4 border-b border-slate-700/50">
                    <div><i class="fas fa-user text-cyan-400 mr-1"></i>${debate.author}</div>
                    <div><i class="fas fa-calendar text-cyan-400 mr-1"></i>${debate.date}</div>
                    <div><i class="fas fa-users text-cyan-400 mr-1"></i>${debate.participants} participants</div>
                    <div><i class="fas fa-star text-yellow-400 mr-1"></i>${debate.rating} rating</div>
                    <div><i class="fas fa-eye text-cyan-400 mr-1"></i>${debate.views} views</div>
                    <div><i class="fas fa-tag text-cyan-400 mr-1"></i>${debate.category}</div>
                </div>

                <div class="flex gap-2">
                    <button class="flex-1 bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/40 px-3 py-2 rounded-lg text-sm font-semibold transition edit-btn" data-id="${debate.id}">
                        <i class="fas fa-edit mr-1"></i> Edit
                    </button>
                    <button class="flex-1 bg-red-600/20 text-red-400 hover:bg-red-600/40 px-3 py-2 rounded-lg text-sm font-semibold transition delete-btn" data-id="${debate.id}">
                        <i class="fas fa-trash mr-1"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }).join("");

    container.innerHTML = cards;

    // Event listeners on buttons
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => deleteDebate(parseInt(e.currentTarget.dataset.id)));
    });
    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", (e) => openEditModal(parseInt(e.currentTarget.dataset.id)));
    });
};

// ============================================
// CREATE - Array.push()
// ============================================

const addDebate = () => {
    // trim() - string method #3
    const title = cleanInput(document.getElementById("debateTitle").value);
    const topic = document.getElementById("debateTopic").value;
    const author = cleanInput(document.getElementById("debateAuthor").value);
    const description = cleanInput(document.getElementById("debateDescription").value);
    const status = document.getElementById("debateStatus").value;
    const date = document.getElementById("debateDate").value;
    const difficulty = document.getElementById("debateDifficulty").value;
    const category = document.getElementById("debateCategory").value;

    if (!title || !topic || !author || !description || !date) {
        alert("⚠️ Please fill in all required fields!");
        return;
    }

    if (title.length < 5) {
        alert("⚠️ Title must be at least 5 characters!");
        return;
    }

    if (author.length < 3) {
        alert("⚠️ Author name must be at least 3 characters!");
        return;
    }

    // cleanDescription() uses replace() - string method #5
    const cleanedDesc = cleanDescription(description);

    const newDebate = {
        id: nextId++,
        title: title,
        topic: topic,
        author: author,
        description: cleanedDesc,
        status: status,
        date: date,
        difficulty: difficulty,
        category: category,
        participants: Math.floor(Math.random() * 25) + 5,
        rating: parseFloat((Math.random() * 0.9 + 4.0).toFixed(1)),
        votes: Math.floor(Math.random() * 150) + 30,
        views: Math.floor(Math.random() * 3000) + 300,
        trending: Math.random() > 0.5
    };

    // Array.push()
    debates.push(newDebate);

    // Clear form
    document.getElementById("addDebateForm").reset();

    displayDebates();
    updateAnalytics();
    alert("✅ Debate added successfully!");
};

// ============================================
// DELETE - Array.filter()
// ============================================

const deleteDebate = (id) => {
    if (!confirm("Are you sure you want to delete this debate?")) return;
    // Array.filter()
    debates = debates.filter(d => d.id !== id);
    displayDebates();
    updateAnalytics();
    alert("✅ Debate deleted!");
};

// ============================================
// EDIT - Open Modal
// ============================================

const openEditModal = (id) => {
    // Array.find()
    const debate = debates.find(d => d.id === id);
    if (!debate) return;

    document.getElementById("editDebateId").value = debate.id;
    document.getElementById("editTitle").value = debate.title;
    document.getElementById("editTopic").value = debate.topic;
    document.getElementById("editAuthor").value = debate.author;
    document.getElementById("editDescription").value = debate.description;
    document.getElementById("editStatus").value = debate.status;
    document.getElementById("editDate").value = debate.date;
    document.getElementById("editDifficulty").value = debate.difficulty;

    document.getElementById("editModal").classList.remove("hidden");
};

// ============================================
// UPDATE - Object.assign()
// ============================================

const updateDebate = () => {
    const id = parseInt(document.getElementById("editDebateId").value);
    const title = cleanInput(document.getElementById("editTitle").value);
    const topic = document.getElementById("editTopic").value;
    const author = cleanInput(document.getElementById("editAuthor").value);
    const description = cleanInput(document.getElementById("editDescription").value);
    const status = document.getElementById("editStatus").value;
    const date = document.getElementById("editDate").value;
    const difficulty = document.getElementById("editDifficulty").value;

    if (!title || !topic || !author || !description || !date) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    const idx = debates.findIndex(d => d.id === id);
    if (idx === -1) return;

    // Object.assign() - Task 5 Object CRUD method
    debates[idx] = updateDebateObject(debates[idx], {
        title, topic, author, description, status, date, difficulty
    });

    document.getElementById("editModal").classList.add("hidden");
    displayDebates();
    updateAnalytics();
    alert("✅ Debate updated!");
};

// ============================================
// TASK 3: SEARCH & FILTER - 5+ Filters
// Uses: filter(), map(), sort(), reduce(), includes(), find(), every(), some()
// ============================================

const applyFilters = () => {
    // includes() - string method #4
    const keyword = document.getElementById("filterKeyword")?.value || "";
    const topic = document.getElementById("filterTopic")?.value || "";
    const status = document.getElementById("filterStatus")?.value || "";
    const difficulty = document.getElementById("filterDifficulty")?.value || "";
    const rating = parseFloat(document.getElementById("filterRating")?.value) || 0;
    const trending = document.getElementById("filterTrending")?.value || "";
    const sortBy = document.getElementById("sortBy")?.value || "";

    // Filter 1: Keyword search (title + description) - uses includes()
    // Filter 2: Topic filter
    // Filter 3: Status filter
    // Filter 4: Difficulty filter
    // Filter 5: Rating filter
    // Filter 6: Trending filter

    // arr.filter()
    let filtered = debates.filter(debate => {
        const matchKeyword = !keyword || containsKeyword(debate.title, keyword) || containsKeyword(debate.description, keyword);
        const matchTopic = !topic || debate.topic === topic;
        const matchStatus = !status || debate.status === status;
        const matchDifficulty = !difficulty || debate.difficulty === difficulty;
        const matchRating = rating === 0 || debate.rating >= rating;
        const matchTrending = !trending || (trending === "yes" && debate.trending === true);

        return matchKeyword && matchTopic && matchStatus && matchDifficulty && matchRating && matchTrending;
    });

    // arr.sort()
    if (sortBy === "rating") {
        filtered = filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "date") {
        filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "participants") {
        filtered = filtered.sort((a, b) => b.participants - a.participants);
    } else if (sortBy === "views") {
        filtered = filtered.sort((a, b) => b.views - a.views);
    }

    // arr.some() - check karo ke koi bhi trending hai?
    const hasTrending = filtered.some(d => d.trending);
    const trendingInfo = document.getElementById("trendingInfo");
    if (trendingInfo) {
        trendingInfo.textContent = hasTrending ? "🔥 Trending debates found!" : "No trending debates in results.";
    }

    // arr.every() - check karo ke sab active hain?
    const allActive = filtered.every(d => d.status === "Active");
    const activeInfo = document.getElementById("activeInfo");
    if (activeInfo) {
        activeInfo.textContent = allActive && filtered.length > 0 ? "✅ All results are Active debates." : "";
    }

    // arr.reduce() - total participants count
    const totalParticipants = filtered.reduce((sum, d) => sum + d.participants, 0);
    const participantInfo = document.getElementById("participantInfo");
    if (participantInfo) {
        participantInfo.textContent = filtered.length > 0 ? `👥 Total participants in results: ${totalParticipants}` : "";
    }

    displayDebates(filtered);
};

// ============================================
// ANALYTICS DASHBOARD
// ============================================

const updateAnalytics = () => {
    // arr.filter() + arr.reduce() + arr.find()
    const total = debates.length;
    const active = debates.filter(d => d.status === "Active").length;
    const avgRating = debates.reduce((sum, d) => sum + d.rating, 0) / total;
    const trendingCount = debates.filter(d => d.trending).length;

    const elTotal = document.getElementById("totalDebatesStats");
    const elActive = document.getElementById("activeDebatesStats");
    const elRating = document.getElementById("avgRatingStats");
    const elTrending = document.getElementById("trendingDebatesStats");

    if (elTotal) elTotal.textContent = total;
    if (elActive) elActive.textContent = active;
    if (elRating) elRating.textContent = avgRating.toFixed(1);
    if (elTrending) elTrending.textContent = trendingCount;
};

// ============================================
// MOBILE MENU
// ============================================

const initMobileMenu = () => {
    const btn = document.getElementById("mobileMenuBtn");
    const menu = document.getElementById("mobileMenu");
    if (btn && menu) {
        btn.addEventListener("click", () => menu.classList.toggle("hidden"));
        menu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => menu.classList.add("hidden"));
        });
    }
};

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Theme init
    initTheme();

    // Theme toggle button
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    // Mobile menu
    initMobileMenu();

    // Display debates
    displayDebates();
    updateAnalytics();

    // Add debate button
    const addBtn = document.getElementById("addDebateBtn");
    if (addBtn) addBtn.addEventListener("click", addDebate);

    // Filter listeners
    ["filterKeyword", "filterTopic", "filterStatus", "filterDifficulty",
     "filterRating", "filterTrending", "sortBy"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", applyFilters);
    });
    const keywordEl = document.getElementById("filterKeyword");
    if (keywordEl) keywordEl.addEventListener("input", applyFilters);

    // Reset filters
    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            ["filterKeyword", "filterTopic", "filterStatus",
             "filterDifficulty", "filterRating", "filterTrending", "sortBy"].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = "";
            });
            displayDebates();
        });
    }

    // Edit modal buttons
    const updateBtn = document.getElementById("updateDebateBtn");
    if (updateBtn) updateBtn.addEventListener("click", updateDebate);

    const closeModal = () => document.getElementById("editModal").classList.add("hidden");
    const closeBtns = ["closeModalBtn", "cancelEditBtn"];
    closeBtns.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", closeModal);
    });

    window.addEventListener("click", (e) => {
        const modal = document.getElementById("editModal");
        if (e.target === modal) closeModal();
    });

    console.log("✅ SmartDebate Assignment 02 - Loaded!");
});