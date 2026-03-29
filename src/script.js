// ============================================
// SMARTDEBATE PROJECT - LAB TASK 3
// JavaScript Fundamentals & DOM Manipulation
// ============================================

// ============================================
// STEP 1: DECLARE JS VARIABLES AND DATA TYPES
// ============================================

// 1. STRING - App name and description
const appName = "SmartDebate";
const appDescription = "Connect. Discuss. Debate.";
const appVersion = "1.0.0";

// 2. NUMBER - Statistics and counts
const activeUsers = 50000;
const totalDebates = 100000;
const messagesExchanged = 1000000;
const countriesActive = 180;

// 3. BOOLEAN - Feature flags and user settings
const isDarkModeEnabled = true;
const isAIModerationActive = true;
const hasUserLoggedIn = false;
const isProUser = false;

// 4. ARRAY - List of trending topics
const trendingTopics = [
    "AI vs Humans",
    "Climate Change",
    "Messi vs Ronaldo",
    "Pakistan Politics",
    "Future of Crypto"
];

// 5. OBJECT - User profile information
const userProfile = {
    username: "smartdebater",
    email: "user@smartdebate.com",
    reputation: 250,
    debatesParticipated: 32,
    joinedDate: "2024-01-15",
    favorites: ["AI", "Technology", "Politics"]
};

// 6. ANOTHER OBJECT - Live debate statistics
const liveDebateStats = {
    totalActive: 12,
    topicName: "AI Replacing Jobs",
    participants: 24,
    startTime: "2024-03-12 10:30 AM",
    expectedDuration: "1 hour"
};

// ============================================
// STEP 2: DISPLAYING VARIABLES USING DOM
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    
    // Display String Variables
    const appNameEl = document.getElementById("appNameDisplay");
    const appDescEl = document.getElementById("appDescDisplay");
    const versionEl = document.getElementById("versionDisplay");
    
    if (appNameEl) appNameEl.innerHTML = appName;
    if (appDescEl) appDescEl.innerHTML = appDescription;
    if (versionEl) versionEl.innerHTML = "Version " + appVersion;

    // Display Number Variables
    const usersEl = document.getElementById("usersCount");
    const debatesEl = document.getElementById("debatesCount");
    const messagesEl = document.getElementById("messagesCount");
    
    if (usersEl) usersEl.innerHTML = activeUsers.toLocaleString();
    if (debatesEl) debatesEl.innerHTML = totalDebates.toLocaleString();
    if (messagesEl) messagesEl.innerHTML = messagesExchanged.toLocaleString();

    // Display Boolean Variables
    const darkModeEl = document.getElementById("darkModeStatus");
    const moderationEl = document.getElementById("moderationStatus");
    
    if (darkModeEl) darkModeEl.innerHTML = isDarkModeEnabled ? "✓ Enabled" : "✗ Disabled";
    if (moderationEl) moderationEl.innerHTML = isAIModerationActive ? "✓ Active" : "✗ Inactive";

    // Display Array Variables (Trending Topics)
    let topicsHTML = "";
    for (let i = 0; i < trendingTopics.length; i++) {
        topicsHTML += "• " + trendingTopics[i] + "\n";
    }
    const topicsEl = document.getElementById("topicsDisplay");
    if (topicsEl) topicsEl.innerHTML = topicsHTML;

    // Display Object Variables (User Profile)
    const usernameEl = document.getElementById("usernameDisplay");
    const reputationEl = document.getElementById("reputationDisplay");
    const userDebatesEl = document.getElementById("debatesDisplay");
    
    if (usernameEl) usernameEl.innerHTML = userProfile.username;
    if (reputationEl) reputationEl.innerHTML = userProfile.reputation + " points";
    if (userDebatesEl) userDebatesEl.innerHTML = userProfile.debatesParticipated + " debates";

    // Display Live Debate Stats
    const debateTitleEl = document.getElementById("debateTitleDisplay");
    const participantsEl = document.getElementById("participantsDisplay");
    
    if (debateTitleEl) debateTitleEl.innerHTML = liveDebateStats.topicName;
    if (participantsEl) participantsEl.innerHTML = liveDebateStats.participants + " participants";

    // ============================================
    // LAB TASK 3 SECTION DISPLAY
    // ============================================

    const platformNameEl = document.getElementById("platformName");
    const totalUsersEl = document.getElementById("totalUsers");
    const isLiveEl = document.getElementById("isLive");
    const trendingEl = document.getElementById("trending");
    const statsEl = document.getElementById("stats");

    if (platformNameEl) {
        platformNameEl.innerHTML = `<strong>📱 Platform:</strong> ${appName} ${appVersion}`;
    }
    if (totalUsersEl) {
        totalUsersEl.innerHTML = `<strong>👥 Active Users:</strong> ${activeUsers.toLocaleString()}`;
    }
    if (isLiveEl) {
        isLiveEl.innerHTML = `<strong>🤖 AI Moderation:</strong> ${isAIModerationActive ? '✓ Active' : '✗ Inactive'}`;
    }
    if (trendingEl) {
        const topicsList = trendingTopics.join(", ");
        trendingEl.innerHTML = `<strong>📈 Trending Topics:</strong> ${topicsList}`;
    }
    if (statsEl) {
        statsEl.innerHTML = `<strong>📊 Total Debates:</strong> ${totalDebates.toLocaleString()} | <strong>💬 Messages:</strong> ${messagesExchanged.toLocaleString()}`;
    }

    // ============================================
    // STEP 3: CREATE ARROW FUNCTIONS
    // ============================================

    const generateProjectSummary = () => {
        // Calculate average debates per user
        const avgDebatesPerUser = Math.round(totalDebates / activeUsers);
        
        // Calculate average messages per debate
        const avgMessagesPerDebate = Math.round(messagesExchanged / totalDebates);
        
        // Create summary object
        const summary = {
            appName: appName,
            totalUsers: activeUsers,
            totalDebates: totalDebates,
            avgDebatesPerUser: avgDebatesPerUser,
            avgMessagesPerDebate: avgMessagesPerDebate,
            topicsCount: trendingTopics.length,
            generatedAt: new Date().toLocaleString()
        };

        // Format and return summary
        const summaryText = `📊 SMARTDEBATE PROJECT SUMMARY
================================
App Name: ${summary.appName}
Active Users: ${summary.totalUsers.toLocaleString()}
Total Debates: ${summary.totalDebates.toLocaleString()}
Avg Debates/User: ${summary.avgDebatesPerUser}
Avg Messages/Debate: ${summary.avgMessagesPerDebate}
Active Topics: ${summary.topicsCount}
Generated: ${summary.generatedAt}
        `;
        
        return summaryText;
    };

    // Another Arrow Function - Calculate User Score
    const calculateUserScore = (debatesCount, reputation, topicsCount) => {
        // Simple scoring algorithm
        const debateScore = debatesCount * 10;
        const reputationScore = reputation * 2;
        const topicScore = topicsCount * 15;
        
        const totalScore = debateScore + reputationScore + topicScore;
        
        return {
            debateScore: debateScore,
            reputationScore: reputationScore,
            topicScore: topicScore,
            totalScore: totalScore,
            level: totalScore >= 500 ? "Expert" : totalScore >= 300 ? "Advanced" : "Beginner"
        };
    };

    // Dynamic Content Update Handler
    const updatePageContent = (elementId, newContent, animate = true) => {
        const element = document.getElementById(elementId);
        
        if (animate) {
            element.style.opacity = "0";
            element.style.transition = "opacity 0.3s ease-in-out";
            
            setTimeout(() => {
                element.innerHTML = newContent;
                element.style.opacity = "1";
            }, 150);
        } else {
            element.innerHTML = newContent;
        }
    };

    // ============================================
    // STEP 4: IMPLEMENT CLICK EVENT LISTENERS
    // ============================================

    // Button 1: Show Summary
    const showSummaryBtn = document.getElementById("showSummaryBtn");
    if (showSummaryBtn) {
        showSummaryBtn.addEventListener("click", () => {
            const summary = generateProjectSummary();
            updatePageContent("summaryOutput", `<pre>${summary}</pre>`, true);
            document.getElementById("summaryOutput").style.display = "block";
        });
    }

    // Button 2: Calculate Score
    const calculateScoreBtn = document.getElementById("calculateScoreBtn");
    if (calculateScoreBtn) {
        calculateScoreBtn.addEventListener("click", () => {
            const score = calculateUserScore(
                userProfile.debatesParticipated,
                userProfile.reputation,
                userProfile.favorites.length
            );
            
            const scoreDisplay = `🏆 USER SCORE CALCULATION
========================
Debates Score: ${score.debateScore} points
Reputation Score: ${score.reputationScore} points
Topics Score: ${score.topicScore} points
────────────────────────
Total Score: ${score.totalScore} points
User Level: ${score.level}
            `;
            
            updatePageContent("scoreOutput", `<pre>${scoreDisplay}</pre>`, true);
            document.getElementById("scoreOutput").style.display = "block";
        });
    }

    // Button 3: Lab Task 3 Summary Button
    const summaryBtn = document.getElementById("summaryBtn");
    if (summaryBtn) {
        summaryBtn.addEventListener("click", () => {
            const summary = generateProjectSummary();
            const summaryBox = document.getElementById("summaryBox");
            if (summaryBox) {
                summaryBox.innerHTML = summary;
            }
        });
    }

    // Button 4: Lab Task 3 Score Button
    const scoreBtn = document.getElementById("scoreBtn");
    if (scoreBtn) {
        scoreBtn.addEventListener("click", () => {
            const score = calculateUserScore(
                userProfile.debatesParticipated,
                userProfile.reputation,
                userProfile.favorites.length
            );
            
            const scoreDisplay = `🏆 USER SCORE CALCULATION
========================
Debates Score: ${score.debateScore} points
Reputation Score: ${score.reputationScore} points
Topics Score: ${score.topicScore} points
────────────────────────
Total Score: ${score.totalScore} points
User Level: ${score.level}
            `;
            
            const scoreBox = document.getElementById("scoreBox");
            if (scoreBox) {
                scoreBox.innerHTML = scoreDisplay;
            }
        });
    }

    // ============================================
    // STEP 5: FAQ ACCORDION TOGGLE
    // ============================================

    const faqButtons = document.querySelectorAll(".faq-btn");
    faqButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            if (content && content.classList.contains('accordion-content')) {
                content.classList.toggle('hidden');
                if (icon) {
                    icon.style.transform = content.classList.contains('hidden') 
                        ? 'rotate(0deg)' 
                        : 'rotate(180deg)';
                }
            }
        });
    });

    console.log("✅ SmartDebate Lab Task 3 - All features loaded!");
    console.log("📊 Variables:", { appName, activeUsers, isDarkModeEnabled, trendingTopics, userProfile });
});

// ============================================
// ADDITIONAL FEATURE: Real-time Statistics
// ============================================

const updateStatistics = () => {
    let count = 0;
    const statsDisplay = document.getElementById("liveStats");
    
    if (statsDisplay) {
        const counter = setInterval(() => {
            if (count < activeUsers) {
                count += 500;
                statsDisplay.innerHTML = `Active Users: ${count.toLocaleString()}`;
            } else {
                clearInterval(counter);
            }
        }, 100);
    }
};


// ===============================================
// LAB TASK 4: CRUD OPERATIONS & CONTROL STRUCTURES
// SmartDebate Project - ENHANCED VERSION
// ===============================================

// ===============================================
// STEP 1: ARRAY OF OBJECTS (WITH EXTENDED PROPERTIES)
// ===============================================

let debatesArray = [
    {
        id: 1,
        title: "Is AI a Threat to Humanity?",
        topic: "Technology",
        author: "Ahmed Khan",
        description: "Should we be concerned about artificial intelligence advancement?",
        status: "Active",
        date: "2024-03-15",
        participants: 24,
        rating: 4.8,
        votes: 156,
        difficulty: "Advanced",
        trending: true,
        views: 2845,
        category: "Tech & Innovation"
    },
    {
        id: 2,
        title: "Climate Change Solutions",
        topic: "Climate",
        author: "Fatima Ali",
        description: "What are the most effective solutions for climate change?",
        status: "Active",
        date: "2024-03-12",
        participants: 18,
        rating: 4.6,
        votes: 143,
        difficulty: "Intermediate",
        trending: true,
        views: 1950,
        category: "Environment"
    },
    {
        id: 3,
        title: "Messi vs Ronaldo",
        topic: "Sports",
        author: "Hassan Malik",
        description: "Who is the greatest football player of all time?",
        status: "Closed",
        date: "2024-03-10",
        participants: 32,
        rating: 4.9,
        votes: 287,
        difficulty: "Beginner",
        trending: false,
        views: 5620,
        category: "Sports"
    },
    {
        id: 4,
        title: "Future of Education",
        topic: "Education",
        author: "Zara Khan",
        description: "Should online education replace traditional schooling?",
        status: "Active",
        date: "2024-03-18",
        participants: 15,
        rating: 4.5,
        votes: 98,
        difficulty: "Intermediate",
        trending: false,
        views: 1203,
        category: "Learning"
    },
    {
        id: 5,
        title: "Pakistan's Economic Future",
        topic: "Politics",
        author: "Ali Raza",
        description: "What policies will improve Pakistan's economy?",
        status: "Active",
        date: "2024-03-16",
        participants: 22,
        rating: 4.7,
        votes: 167,
        difficulty: "Advanced",
        trending: true,
        views: 3421,
        category: "Politics"
    },
    {
        id: 6,
        title: "Cryptocurrency Future",
        topic: "Technology",
        author: "Sara Ahmed",
        description: "Will crypto replace traditional banking?",
        status: "Active",
        date: "2024-03-19",
        participants: 31,
        rating: 4.4,
        votes: 201,
        difficulty: "Advanced",
        trending: true,
        views: 4156,
        category: "Finance"
    }
];

let nextId = 6;

// ===============================================
// STEP 2: DISPLAY DEBATES USING ARRAY.MAP()
// ===============================================

function displayDebates(debatesToDisplay = debatesArray) {
    const container = document.getElementById("debatesContainer");
    const noMessage = document.getElementById("noDebatesMessage");
    const count = document.getElementById("debateCount");

    if (debatesToDisplay.length === 0) {
        container.innerHTML = "";
        noMessage.style.display = "block";
        count.textContent = "0";
        return;
    }

    noMessage.style.display = "none";
    count.textContent = debatesToDisplay.length;

    // Using Array.map() to transform debates into HTML cards with ENHANCED features
    const debateCards = debatesToDisplay.map(debate => {
        const statusClass = debate.status === "Active" ? "status-active" : "status-closed";
        
        // Generate rating stars
        const stars = Math.round(debate.rating);
        let starHTML = '';
        for (let i = 0; i < 5; i++) {
            starHTML += `<i class="fas fa-star text-yellow-400 text-xs"></i>`;
        }
        
        // Difficulty color
        let difficultyColor = "bg-blue-600/20 text-blue-400";
        if (debate.difficulty === "Beginner") difficultyColor = "bg-green-600/20 text-green-400";
        if (debate.difficulty === "Advanced") difficultyColor = "bg-red-600/20 text-red-400";
        
        // Trending badge
        const trendingBadge = debate.trending ? `<span class="text-xs px-2 py-1 bg-orange-600/30 text-orange-400 rounded-full ml-2">🔥 TRENDING</span>` : '';
        
        return `
            <div class="glass rounded-lg p-6 border border-purple-500/20 card-hover relative overflow-hidden">
                <!-- Trending indicator -->
                ${debate.trending ? '<div class="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-transparent opacity-20"></div>' : ''}
                
                <!-- Header -->
                <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                        <h3 class="font-bold text-lg text-cyan-300 mb-2">${debate.title}</h3>
                        <div class="flex gap-2 mb-2">
                            <span class="inline-block text-xs px-2 py-1 bg-purple-600/20 text-purple-400 rounded-full">${debate.topic}</span>
                            <span class="inline-block text-xs px-2 py-1 ${difficultyColor} rounded-full">${debate.difficulty}</span>
                            ${trendingBadge}
                        </div>
                    </div>
                    <span class="status-badge ${statusClass}">${debate.status}</span>
                </div>
                
                <!-- Description -->
                <p class="text-slate-400 text-sm mb-4">${debate.description}</p>
                
                <!-- Rating & Stats -->
                <div class="mb-4 pb-4 border-b border-slate-700/50">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex gap-1">
                            ${starHTML}
                            <span class="text-xs text-slate-400 ml-2">${debate.rating} (${debate.votes} votes)</span>
                        </div>
                        <span class="text-xs text-slate-400"><i class="fas fa-eye mr-1"></i>${debate.views} views</span>
                    </div>
                </div>
                
                <!-- Details Grid -->
                <div class="grid grid-cols-2 gap-3 text-xs text-slate-400 mb-4">
                    <div><i class="fas fa-user text-cyan-400 mr-1"></i> ${debate.author}</div>
                    <div><i class="fas fa-calendar text-cyan-400 mr-1"></i> ${debate.date}</div>
                    <div><i class="fas fa-users text-cyan-400 mr-1"></i> ${debate.participants} participants</div>
                    <div><i class="fas fa-tag text-cyan-400 mr-1"></i> ${debate.category}</div>
                </div>
                
                <!-- Action Buttons -->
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

    container.innerHTML = debateCards;

    // Add event listeners to delete and edit buttons
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => deleteDebate(parseInt(e.currentTarget.dataset.id)));
    });

    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", (e) => openEditModal(parseInt(e.currentTarget.dataset.id)));
    });
}

// ===============================================
// STEP 3: CREATE NEW DEBATE (Array.push())
// ===============================================

function addDebate() {
    const title = document.getElementById("debateTitle").value.trim();
    const topic = document.getElementById("debateTopic").value;
    const author = document.getElementById("debateAuthor").value.trim();
    const description = document.getElementById("debateDescription").value.trim();
    const status = document.getElementById("debateStatus").value;
    const date = document.getElementById("debateDate").value;
    const difficulty = document.getElementById("debateDifficulty")?.value || "Intermediate";
    const category = document.getElementById("debateCategory")?.value || "General";

    // IF-ELSE Condition 1: Validate all fields
    if (!title || !topic || !author || !description || !date) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    // IF-ELSE Condition 2: Check title length
    if (title.length < 5) {
        alert("⚠️ Title must be at least 5 characters long!");
        return;
    }

    // IF-ELSE Condition 3: Check author name validity
    if (author.length < 3) {
        alert("⚠️ Author name must be at least 3 characters!");
        return;
    }

    // Create new debate object with ENHANCED properties
    const newDebate = {
        id: nextId++,
        title: title,
        topic: topic,
        author: author,
        description: description,
        status: status,
        date: date,
        difficulty: difficulty,
        category: category,
        participants: Math.floor(Math.random() * 30) + 5,
        rating: (Math.random() * 0.6 + 4.0).toFixed(1),
        votes: Math.floor(Math.random() * 200) + 50,
        views: Math.floor(Math.random() * 5000) + 500,
        trending: Math.random() > 0.5
    };

    // Push new debate to array
    debatesArray.push(newDebate);

    // Clear form fields
    document.getElementById("debateTitle").value = "";
    document.getElementById("debateTopic").value = "";
    document.getElementById("debateAuthor").value = "";
    document.getElementById("debateDescription").value = "";
    document.getElementById("debateStatus").value = "Active";
    document.getElementById("debateDate").value = "";
    if (document.getElementById("debateDifficulty")) document.getElementById("debateDifficulty").value = "Intermediate";
    if (document.getElementById("debateCategory")) document.getElementById("debateCategory").value = "General";

    // Refresh display
    displayDebates();
    alert("✅ Debate added successfully!");
}

// ===============================================
// STEP 4: DELETE DEBATE (Array.filter())
// ===============================================

function deleteDebate(debateId) {
    if (confirm("Are you sure you want to delete this debate?")) {
        // Using Array.filter() to remove the debate
        debatesArray = debatesArray.filter(debate => debate.id !== debateId);
        displayDebates();
        alert("✅ Debate deleted successfully!");
    }
}

// ===============================================
// STEP 5: EDIT DEBATE (Modal + Update)
// ===============================================

function openEditModal(debateId) {
    const debate = debatesArray.find(d => d.id === debateId);
    
    if (!debate) return;

    // IF-ELSE Condition 3: Check if debate exists
    if (!debate) {
        alert("Debate not found!");
        return;
    }

    document.getElementById("editDebateId").value = debate.id;
    document.getElementById("editTitle").value = debate.title;
    document.getElementById("editTopic").value = debate.topic;
    document.getElementById("editAuthor").value = debate.author;
    document.getElementById("editDescription").value = debate.description;
    document.getElementById("editStatus").value = debate.status;
    document.getElementById("editDate").value = debate.date;

    document.getElementById("editModal").classList.add("active");
}

function updateDebate() {
    const id = parseInt(document.getElementById("editDebateId").value);
    const title = document.getElementById("editTitle").value.trim();
    const topic = document.getElementById("editTopic").value;
    const author = document.getElementById("editAuthor").value.trim();
    const description = document.getElementById("editDescription").value.trim();
    const status = document.getElementById("editStatus").value;
    const date = document.getElementById("editDate").value;

    // IF-ELSE Condition 4: Validate updated fields
    if (!title || !topic || !author || !description || !date) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    // Find and update the debate
    const debateIndex = debatesArray.findIndex(d => d.id === id);
    
    if (debateIndex !== -1) {
        debatesArray[debateIndex] = {
            ...debatesArray[debateIndex],
            title: title,
            topic: topic,
            author: author,
            description: description,
            status: status,
            date: date
        };

        document.getElementById("editModal").classList.remove("active");
        displayDebates();
        alert("✅ Debate updated successfully!");
    }
}

// ===============================================
// STEP 6: SEARCH & FILTER FUNCTIONS
// ===============================================

function applyFilters() {
    const filterTopic = document.getElementById("filterTopic").value;
    const filterAuthor = document.getElementById("filterAuthor").value.toLowerCase();
    const filterStatus = document.getElementById("filterStatus").value;
    const filterKeyword = document.getElementById("filterKeyword").value.toLowerCase();
    const filterDifficulty = document.getElementById("filterDifficulty").value;
    const filterRating = parseFloat(document.getElementById("filterRating").value) || 0;
    const filterTrending = document.getElementById("filterTrending").value;

    // Filter debates based on ALL 7 criteria
    let filtered = debatesArray.filter(debate => {
        const matchTopic = !filterTopic || debate.topic === filterTopic;
        const matchAuthor = !filterAuthor || debate.author.toLowerCase().includes(filterAuthor);
        const matchStatus = !filterStatus || debate.status === filterStatus;
        const matchKeyword = !filterKeyword || 
                            debate.title.toLowerCase().includes(filterKeyword) ||
                            debate.description.toLowerCase().includes(filterKeyword);
        const matchDifficulty = !filterDifficulty || debate.difficulty === filterDifficulty;
        const matchRating = filterRating === 0 || parseFloat(debate.rating) >= filterRating;
        const matchTrending = filterTrending === "" || (filterTrending === "true" && debate.trending);

        return matchTopic && matchAuthor && matchStatus && matchKeyword && 
               matchDifficulty && matchRating && matchTrending;
    });

    displayDebates(filtered);
}

// ===============================================
// STEP 7: CONTROL STRUCTURES DEMOS
// ===============================================

// IF-ELSE CONDITIONS DEMO (5+ scenarios)
function demoIfElse() {
    let output = "🔧 IF-ELSE CONDITIONS DEMO\n";
    output += "================================\n\n";

    let condition1 = 0;
    for (let i = 0; i < debatesArray.length; i++) {
        if (debatesArray[i].status === "Active") {
            condition1++;
        }
    }
    output += `Condition 1: IF status is "Active" THEN count them\n`;
    output += `Result: ${condition1} active debates\n\n`;

    let condition2 = 0;
    for (let i = 0; i < debatesArray.length; i++) {
        if (debatesArray[i].participants > 20) {
            condition2++;
        }
    }
    output += `Condition 2: IF participants > 20 THEN count them\n`;
    output += `Result: ${condition2} debates with 20+ participants\n\n`;

    let condition3 = "";
    if (debatesArray.length > 5) {
        condition3 = "✓ Platform is active with " + debatesArray.length + " debates";
    } else {
        condition3 = "✗ Need more debates to activate";
    }
    output += `Condition 3: IF total debates > 5 THEN active, ELSE inactive\n`;
    output += `Result: ${condition3}\n\n`;

    let condition4 = debatesArray.filter(d => d.topic === "Technology").length;
    if (condition4 > 0) {
        output += `Condition 4: Technology debates exist\n`;
        output += `Result: ${condition4} Technology debates found\n\n`;
    } else {
        output += `Condition 4: No Technology debates\n\n`;
    }

    let condition5 = debatesArray.find(d => d.author === "Ahmed Khan");
    if (condition5) {
        output += `Condition 5: Ahmed Khan's debate exists\n`;
        output += `Result: "${condition5.title}"\n`;
    } else {
        output += `Condition 5: Ahmed Khan has no debates\n`;
    }

    showOutput(output);
}

// FOR LOOP DEMO - Display as Table
function demoForLoop() {
    let output = "🔄 FOR LOOP DEMO - CREATE DEBATE TABLE\n";
    output += "=========================================\n\n";
    output += "DATABASE ENTRY LOG\n";
    output += "─────────────────────────────────────────────────────────────\n";
    output += "ID    | TITLE                           | STATUS   | RATING\n";
    output += "─────────────────────────────────────────────────────────────\n";

    for (let i = 0; i < debatesArray.length; i++) {
        const debate = debatesArray[i];
        const id = String(debate.id).padEnd(5);
        const title = debate.title.substring(0, 28).padEnd(30);
        const status = debate.status.padEnd(9);
        const rating = debate.rating;
        
        output += `${id}| ${title} | ${status} | ${rating}⭐\n`;
    }

    output += "─────────────────────────────────────────────────────────────\n";
    output += `\nTotal Debates in Database: ${debatesArray.length}\n`;
    output += `Generated at: ${new Date().toLocaleString()}\n`;

    showOutput(output);
}

// WHILE LOOP DEMO - System Boot Log
function demoWhileLoop() {
    let output = "🔁 WHILE LOOP DEMO - SYSTEM INITIALIZATION LOG\n";
    output += "==============================================\n\n";
    output += "System Boot Log:\n";
    output += "─────────────────────────────────────────────────────────────\n";

    let counter = 0;
    let totalParticipants = 0;
    let activatedCount = 0;
    
    while (counter < debatesArray.length) {
        const debate = debatesArray[counter];
        totalParticipants += debate.participants;
        
        // IF-ELSE condition inside while loop
        if (debate.status === "Active") {
            activatedCount++;
            output += `>> STATUS: NODE_${counter}_ACTIVATED_OK\n`;
        } else {
            output += `>> STATUS: NODE_${counter}_CLOSED\n`;
        }
        
        counter++;
    }

    output += "─────────────────────────────────────────────────────────────\n";
    output += `\nBoot Summary:\n`;
    output += `Total Nodes Processed: ${counter}\n`;
    output += `Active Nodes: ${activatedCount}\n`;
    output += `Total Participants Loaded: ${totalParticipants}\n`;
    output += `System Status: READY ✓\n`;

    showOutput(output);
}

// COMBINED LOOPS + CONDITIONS DEMO
function demoCombined() {
    let output = "🔧 COMBINED LOOPS + CONDITIONS\n";
    output += "==============================\n\n";

    output += "Categorizing debates by status using loops + conditions:\n";
    output += "─────────────────────────────────────────────────────\n\n";

    let activeDebates = [];
    let closedDebates = [];

    for (let i = 0; i < debatesArray.length; i++) {
        if (debatesArray[i].status === "Active") {
            activeDebates.push(debatesArray[i]);
        } else if (debatesArray[i].status === "Closed") {
            closedDebates.push(debatesArray[i]);
        }
    }

    output += "ACTIVE DEBATES:\n";
    activeDebates.forEach((debate, index) => {
        output += `  ${index + 1}. ${debate.title} (${debate.participants} participants)\n`;
    });

    output += `\nCLOSED DEBATES:\n`;
    closedDebates.forEach((debate, index) => {
        output += `  ${index + 1}. ${debate.title} (${debate.participants} participants)\n`;
    });

    output += `\nSTATISTICS:\n`;
    output += `Active: ${activeDebates.length} | Closed: ${closedDebates.length}\n`;
    output += `Total: ${activeDebates.length + closedDebates.length}\n`;

    showOutput(output);
}

// ===============================================
// ANALYTICS DASHBOARD FUNCTION (NEW FEATURE)
// ===============================================

function updateAnalytics() {
    // Calculate statistics
    const totalDebates = debatesArray.length;
    const activeDebates = debatesArray.filter(d => d.status === "Active").length;
    const avgRating = (debatesArray.reduce((sum, d) => sum + parseFloat(d.rating), 0) / totalDebates).toFixed(1);
    const trendingCount = debatesArray.filter(d => d.trending).length;

    // Update stats boxes
    document.getElementById("totalDebatesStats").textContent = totalDebates;
    document.getElementById("activeDebatesStats").textContent = activeDebates;
    document.getElementById("avgRatingStats").textContent = avgRating;
    document.getElementById("trendingDebatesStats").textContent = trendingCount;

    // Top Topics by participation using FOR LOOP
    let topicStats = {};
    for (let i = 0; i < debatesArray.length; i++) {
        const topic = debatesArray[i].topic;
        topicStats[topic] = (topicStats[topic] || 0) + debatesArray[i].participants;
    }

    let topicsHTML = '';
    let topicEntries = Object.entries(topicStats).sort((a, b) => b[1] - a[1]);
    for (let i = 0; i < Math.min(5, topicEntries.length); i++) {
        const percent = Math.round((topicEntries[i][1] / debatesArray.reduce((sum, d) => sum + d.participants, 0)) * 100);
        topicsHTML += `
            <div class="flex items-center justify-between">
                <span class="text-slate-400">${topicEntries[i][0]}</span>
                <div class="flex items-center gap-2">
                    <div class="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-purple-600 to-cyan-600" style="width: ${percent}%"></div>
                    </div>
                    <span class="text-cyan-400 font-bold text-sm">${percent}%</span>
                </div>
            </div>
        `;
    }
    document.getElementById("topicsList").innerHTML = topicsHTML;

    // Difficulty Distribution using WHILE LOOP
    let difficultyStats = { "Beginner": 0, "Intermediate": 0, "Advanced": 0 };
    let whileIndex = 0;
    while (whileIndex < debatesArray.length) {
        const difficulty = debatesArray[whileIndex].difficulty;
        if (difficultyStats[difficulty] !== undefined) {
            difficultyStats[difficulty]++;
        }
        whileIndex++;
    }

    let difficultyHTML = '';
    const difficulties = ["Beginner", "Intermediate", "Advanced"];
    const colors = ["bg-green-600/30 text-green-400", "bg-blue-600/30 text-blue-400", "bg-red-600/30 text-red-400"];
    for (let i = 0; i < difficulties.length; i++) {
        const count = difficultyStats[difficulties[i]];
        difficultyHTML += `
            <div class="flex items-center justify-between p-3 rounded-lg ${colors[i]}">
                <span class="font-semibold">${difficulties[i]}</span>
                <span class="text-lg font-bold">${count} debates</span>
            </div>
        `;
    }
    document.getElementById("difficultyList").innerHTML = difficultyHTML;
}
    const box = document.getElementById("outputBox");
    const textEl = document.getElementById("outputText");
    textEl.textContent = text;
    box.classList.remove("hidden");
    box.scrollIntoView({ behavior: "smooth" });


// ===============================================
// EVENT LISTENERS & INITIALIZATION
// ===============================================

document.addEventListener("DOMContentLoaded", () => {
    // Add Debate Button
    document.getElementById("addDebateBtn").addEventListener("click", addDebate);

    // Filter Buttons
    document.getElementById("filterTopic").addEventListener("change", applyFilters);
    document.getElementById("filterAuthor").addEventListener("input", applyFilters);
    document.getElementById("filterStatus").addEventListener("change", applyFilters);
    document.getElementById("filterKeyword").addEventListener("input", applyFilters);
    document.getElementById("filterDifficulty").addEventListener("change", applyFilters);
    document.getElementById("filterRating").addEventListener("change", applyFilters);
    document.getElementById("filterTrending").addEventListener("change", applyFilters);

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        document.getElementById("filterTopic").value = "";
        document.getElementById("filterAuthor").value = "";
        document.getElementById("filterStatus").value = "";
        document.getElementById("filterKeyword").value = "";
        document.getElementById("filterDifficulty").value = "";
        document.getElementById("filterRating").value = "";
        document.getElementById("filterTrending").value = "";
        displayDebates();
    });

    // Control Structures Demo Buttons
    document.getElementById("demoIfElseBtn").addEventListener("click", demoIfElse);
    document.getElementById("demoForLoopBtn").addEventListener("click", demoForLoop);
    document.getElementById("demoWhileLoopBtn").addEventListener("click", demoWhileLoop);
    document.getElementById("demoCombinedBtn").addEventListener("click", demoCombined);

    // Edit Modal
    document.getElementById("updateDebateBtn").addEventListener("click", updateDebate);
    document.getElementById("closeModalBtn").addEventListener("click", () => {
        document.getElementById("editModal").classList.remove("active");
    });
    document.getElementById("cancelEditBtn").addEventListener("click", () => {
        document.getElementById("editModal").classList.remove("active");
    });

    // Close modal when clicking outside
    window.addEventListener("click", (e) => {
        const modal = document.getElementById("editModal");
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            console.log("Mobile menu clicked");
        });
    }

    // Initial display
    displayDebates();
    updateAnalytics();
    console.log("✅ Lab Task 4 Initialized!");
    console.log("📊 Debates Array:", debatesArray);
});







// ===============================================
// LAB TASK 4: CRUD OPERATIONS & CONTROL STRUCTURES
// SmartDebate Project - ENHANCED VERSION
// ===============================================

// ===============================================
// STEP 1: ARRAY OF OBJECTS (WITH EXTENDED PROPERTIES)
// ===============================================

let dbatesArray = [
    {
        id: 1,
        title: "Is AI a Threat to Humanity?",
        topic: "Technology",
        author: "Ahmed Khan",
        description: "Should we be concerned about artificial intelligence advancement?",
        status: "Active",
        date: "2024-03-15",
        participants: 24,
        rating: 4.8,
        votes: 156,
        difficulty: "Advanced",
        trending: true,
        views: 2845,
        category: "Tech & Innovation"
    },
    {
        id: 2,
        title: "Climate Change Solutions",
        topic: "Climate",
        author: "Fatima Ali",
        description: "What are the most effective solutions for climate change?",
        status: "Active",
        date: "2024-03-12",
        participants: 18,
        rating: 4.6,
        votes: 143,
        difficulty: "Intermediate",
        trending: true,
        views: 1950,
        category: "Environment"
    },
    {
        id: 3,
        title: "Messi vs Ronaldo",
        topic: "Sports",
        author: "Hassan Malik",
        description: "Who is the greatest football player of all time?",
        status: "Closed",
        date: "2024-03-10",
        participants: 32,
        rating: 4.9,
        votes: 287,
        difficulty: "Beginner",
        trending: false,
        views: 5620,
        category: "Sports"
    },
    {
        id: 4,
        title: "Future of Education",
        topic: "Education",
        author: "Zara Khan",
        description: "Should online education replace traditional schooling?",
        status: "Active",
        date: "2024-03-18",
        participants: 15,
        rating: 4.5,
        votes: 98,
        difficulty: "Intermediate",
        trending: false,
        views: 1203,
        category: "Learning"
    },
    {
        id: 5,
        title: "Pakistan's Economic Future",
        topic: "Politics",
        author: "Ali Raza",
        description: "What policies will improve Pakistan's economy?",
        status: "Active",
        date: "2024-03-16",
        participants: 22,
        rating: 4.7,
        votes: 167,
        difficulty: "Advanced",
        trending: true,
        views: 3421,
        category: "Politics"
    },
    {
        id: 6,
        title: "Cryptocurrency Future",
        topic: "Technology",
        author: "Sara Ahmed",
        description: "Will crypto replace traditional banking?",
        status: "Active",
        date: "2024-03-19",
        participants: 31,
        rating: 4.4,
        votes: 201,
        difficulty: "Advanced",
        trending: true,
        views: 4156,
        category: "Finance"
    }
];

let nextI = 6;

// ===============================================
// STEP 2: DISPLAY DEBATES USING ARRAY.MAP()
// ===============================================

function displayDebates(debatesToDisplay = debatesArray) {
    const container = document.getElementById("debatesContainer");
    const noMessage = document.getElementById("noDebatesMessage");
    const count = document.getElementById("debateCount");

    if (debatesToDisplay.length === 0) {
        container.innerHTML = "";
        noMessage.style.display = "block";
        count.textContent = "0";
        return;
    }

    noMessage.style.display = "none";
    count.textContent = debatesToDisplay.length;

    // Using Array.map() to transform debates into HTML cards with ENHANCED features
    const debateCards = debatesToDisplay.map(debate => {
        const statusClass = debate.status === "Active" ? "status-active" : "status-closed";
        
        // Generate rating stars
        const stars = Math.round(debate.rating);
        let starHTML = '';
        for (let i = 0; i < 5; i++) {
            starHTML += `<i class="fas fa-star text-yellow-400 text-xs"></i>`;
        }
        
        // Difficulty color
        let difficultyColor = "bg-blue-600/20 text-blue-400";
        if (debate.difficulty === "Beginner") difficultyColor = "bg-green-600/20 text-green-400";
        if (debate.difficulty === "Advanced") difficultyColor = "bg-red-600/20 text-red-400";
        
        // Trending badge
        const trendingBadge = debate.trending ? `<span class="text-xs px-2 py-1 bg-orange-600/30 text-orange-400 
        rounded-full ml-2">🔥 TRENDING</span>` : '';
        
        return `
            <div class="glass rounded-lg p-6 border border-purple-500/20 card-hover relative overflow-hidden">
                <!-- Trending indicator -->
                ${debate.trending ? '<div class="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-transparent opacity-20"></div>' : ''}
                
                <!-- Header -->
                <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                        <h3 class="font-bold text-lg text-cyan-300 mb-2">${debate.title}</h3>
                        <div class="flex gap-2 mb-2">
                            <span class="inline-block text-xs px-2 py-1 bg-purple-600/20 text-purple-400 rounded-full">${debate.topic}</span>
                            <span class="inline-block text-xs px-2 py-1 ${difficultyColor} rounded-full">${debate.difficulty}</span>
                            ${trendingBadge}
                        </div>
                    </div>
                    <span class="status-badge ${statusClass}">${debate.status}</span>
                </div>
                
                <!-- Description -->
                <p class="text-slate-400 text-sm mb-4">${debate.description}</p>
                
                <!-- Rating & Stats -->
                <div class="mb-4 pb-4 border-b border-slate-700/50">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex gap-1">
                            ${starHTML}
                            <span class="text-xs text-slate-400 ml-2">${debate.rating} (${debate.votes} votes)</span>
                        </div>
                        <span class="text-xs text-slate-400"><i class="fas fa-eye mr-1"></i>${debate.views} views</span>
                    </div>
                </div>
                
                <!-- Details Grid -->
                <div class="grid grid-cols-2 gap-3 text-xs text-slate-400 mb-4">
                    <div><i class="fas fa-user text-cyan-400 mr-1"></i> ${debate.author}</div>
                    <div><i class="fas fa-calendar text-cyan-400 mr-1"></i> ${debate.date}</div>
                    <div><i class="fas fa-users text-cyan-400 mr-1"></i> ${debate.participants} participants</div>
                    <div><i class="fas fa-tag text-cyan-400 mr-1"></i> ${debate.category}</div>
                </div>
                
                <!-- Action Buttons -->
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

    container.innerHTML = debateCards;

    // Add event listeners to delete and edit buttons
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => deleteDebate(parseInt(e.currentTarget.dataset.id)));
    });

    document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", (e) => openEditModal(parseInt(e.currentTarget.dataset.id)));
    });
}

// ===============================================
// STEP 3: CREATE NEW DEBATE (Array.push())
// ===============================================

function addDebate() {
    const title = document.getElementById("debateTitle").value.trim();
    const topic = document.getElementById("debateTopic").value;
    const author = document.getElementById("debateAuthor").value.trim();
    const description = document.getElementById("debateDescription").value.trim();
    const status = document.getElementById("debateStatus").value;
    const date = document.getElementById("debateDate").value;
    const difficulty = document.getElementById("debateDifficulty")?.value || "Intermediate";
    const category = document.getElementById("debateCategory")?.value || "General";

    // IF-ELSE Condition 1: Validate all fields
    if (!title || !topic || !author || !description || !date) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    // IF-ELSE Condition 2: Check title length
    if (title.length < 5) {
        alert("⚠️ Title must be at least 5 characters long!");
        return;
    }

    // IF-ELSE Condition 3: Check author name validity
    if (author.length < 3) {
        alert("⚠️ Author name must be at least 3 characters!");
        return;
    }

    // Create new debate object with ENHANCED properties
    const newDebate = {
        id: nextId++,
        title: title,
        topic: topic,
        author: author,
        description: description,
        status: status,
        date: date,
        difficulty: difficulty,
        category: category,
        participants: Math.floor(Math.random() * 30) + 5,
        rating: (Math.random() * 0.6 + 4.0).toFixed(1),
        votes: Math.floor(Math.random() * 200) + 50,
        views: Math.floor(Math.random() * 5000) + 500,
        trending: Math.random() > 0.5
    };

    // Push new debate to array
    debatesArray.push(newDebate);

    // Clear form fields
    document.getElementById("debateTitle").value = "";
    document.getElementById("debateTopic").value = "";
    document.getElementById("debateAuthor").value = "";
    document.getElementById("debateDescription").value = "";
    document.getElementById("debateStatus").value = "Active";
    document.getElementById("debateDate").value = "";
    if (document.getElementById("debateDifficulty")) document.getElementById("debateDifficulty").value = "Intermediate";
    if (document.getElementById("debateCategory")) document.getElementById("debateCategory").value = "General";

    // Refresh display
    displayDebates();
    alert("✅ Debate added successfully!");
}

// ===============================================
// STEP 4: DELETE DEBATE (Array.filter())
// ===============================================

function deleteDebate(debateId) {
    if (confirm("Are you sure you want to delete this debate?")) {
        // Using Array.filter() to remove the debate
        debatesArray = debatesArray.filter(debate => debate.id !== debateId);
        displayDebates();
        alert("✅ Debate deleted successfully!");
    }
}

// ===============================================
// STEP 5: EDIT DEBATE (Modal + Update)
// ===============================================

function openEditModal(debateId) {
    const debate = debatesArray.find(d => d.id === debateId);
    
    if (!debate) return;

    // IF-ELSE Condition 3: Check if debate exists
    if (!debate) {
        alert("Debate not found!");
        return;
    }

    document.getElementById("editDebateId").value = debate.id;
    document.getElementById("editTitle").value = debate.title;
    document.getElementById("editTopic").value = debate.topic;
    document.getElementById("editAuthor").value = debate.author;
    document.getElementById("editDescription").value = debate.description;
    document.getElementById("editStatus").value = debate.status;
    document.getElementById("editDate").value = debate.date;

    document.getElementById("editModal").classList.add("active");
}

function updateDebate() {
    const id = parseInt(document.getElementById("editDebateId").value);
    const title = document.getElementById("editTitle").value.trim();
    const topic = document.getElementById("editTopic").value;
    const author = document.getElementById("editAuthor").value.trim();
    const description = document.getElementById("editDescription").value.trim();
    const status = document.getElementById("editStatus").value;
    const date = document.getElementById("editDate").value;

    // IF-ELSE Condition 4: Validate updated fields
    if (!title || !topic || !author || !description || !date) {
        alert("⚠️ Please fill in all fields!");
        return;
    }

    // Find and update the debate
    const debateIndex = debatesArray.findIndex(d => d.id === id);
    
    if (debateIndex !== -1) {
        debatesArray[debateIndex] = {
            ...debatesArray[debateIndex],
            title: title,
            topic: topic,
            author: author,
            description: description,
            status: status,
            date: date
        };

        document.getElementById("editModal").classList.remove("active");
        displayDebates();
        alert("✅ Debate updated successfully!");
    }
}

// ===============================================
// STEP 6: SEARCH & FILTER FUNCTIONS
// ===============================================

function applyFilters() {
    const filterTopic = document.getElementById("filterTopic").value;
    const filterAuthor = document.getElementById("filterAuthor").value.toLowerCase();
    const filterStatus = document.getElementById("filterStatus").value;
    const filterKeyword = document.getElementById("filterKeyword").value.toLowerCase();
    const filterDifficulty = document.getElementById("filterDifficulty").value;
    const filterRating = parseFloat(document.getElementById("filterRating").value) || 0;
    const filterTrending = document.getElementById("filterTrending").value;

    // Filter debates based on ALL 7 criteria
    let filtered = debatesArray.filter(debate => {
        const matchTopic = !filterTopic || debate.topic === filterTopic;
        const matchAuthor = !filterAuthor || debate.author.toLowerCase().includes(filterAuthor);
        const matchStatus = !filterStatus || debate.status === filterStatus;
        const matchKeyword = !filterKeyword || 
                            debate.title.toLowerCase().includes(filterKeyword) ||
                            debate.description.toLowerCase().includes(filterKeyword);
        const matchDifficulty = !filterDifficulty || debate.difficulty === filterDifficulty;
        const matchRating = filterRating === 0 || parseFloat(debate.rating) >= filterRating;
        const matchTrending = filterTrending === "" || (filterTrending === "true" && debate.trending);

        return matchTopic && matchAuthor && matchStatus && matchKeyword && 
               matchDifficulty && matchRating && matchTrending;
    });

    displayDebates(filtered);
}

// ===============================================
// STEP 7: CONTROL STRUCTURES DEMOS
// ===============================================

// IF-ELSE CONDITIONS DEMO (5+ scenarios)
function demoIfElse() {
    let output = "🔧 IF-ELSE CONDITIONS DEMO\n";
    output += "================================\n\n";

    let condition1 = 0;
    for (let i = 0; i < debatesArray.length; i++) {
        if (debatesArray[i].status === "Active") {
            condition1++;
        }
    }
    output += `Condition 1: IF status is "Active" THEN count them\n`;
    output += `Result: ${condition1} active debates\n\n`;

    let condition2 = 0;
    for (let i = 0; i < debatesArray.length; i++) {
        if (debatesArray[i].participants > 20) {
            condition2++;
        }
    }
    output += `Condition 2: IF participants > 20 THEN count them\n`;
    output += `Result: ${condition2} debates with 20+ participants\n\n`;

    let condition3 = "";
    if (debatesArray.length > 5) {
        condition3 = "✓ Platform is active with " + debatesArray.length + " debates";
    } else {
        condition3 = "✗ Need more debates to activate";
    }
    output += `Condition 3: IF total debates > 5 THEN active, ELSE inactive\n`;
    output += `Result: ${condition3}\n\n`;

    let condition4 = debatesArray.filter(d => d.topic === "Technology").length;
    if (condition4 > 0) {
        output += `Condition 4: Technology debates exist\n`;
        output += `Result: ${condition4} Technology debates found\n\n`;
    } else {
        output += `Condition 4: No Technology debates\n\n`;
    }

    let condition5 = debatesArray.find(d => d.author === "Ahmed Khan");
    if (condition5) {
        output += `Condition 5: Ahmed Khan's debate exists\n`;
        output += `Result: "${condition5.title}"\n`;
    } else {
        output += `Condition 5: Ahmed Khan has no debates\n`;
    }

    showOutput(output);
}

// FOR LOOP DEMO - Display as Table
function demoForLoop() {
    let output = "🔄 FOR LOOP DEMO - CREATE DEBATE TABLE\n";
    output += "=========================================\n\n";
    output += "DATABASE ENTRY LOG\n";
    output += "─────────────────────────────────────────────────────────────\n";
    output += "ID    | TITLE                           | STATUS   | RATING\n";
    output += "─────────────────────────────────────────────────────────────\n";

    for (let i = 0; i < debatesArray.length; i++) {
        const debate = debatesArray[i];
        const id = String(debate.id).padEnd(5);
        const title = debate.title.substring(0, 28).padEnd(30);
        const status = debate.status.padEnd(9);
        const rating = debate.rating;
        
        output += `${id}| ${title} | ${status} | ${rating}⭐\n`;
    }

    output += "─────────────────────────────────────────────────────────────\n";
    output += `\nTotal Debates in Database: ${debatesArray.length}\n`;
    output += `Generated at: ${new Date().toLocaleString()}\n`;

    showOutput(output);
}

// WHILE LOOP DEMO - System Boot Log
function demoWhileLoop() {
    let output = "🔁 WHILE LOOP DEMO - SYSTEM INITIALIZATION LOG\n";
    output += "==============================================\n\n";
    output += "System Boot Log:\n";
    output += "─────────────────────────────────────────────────────────────\n";

    let counter = 0;
    let totalParticipants = 0;
    let activatedCount = 0;
    
    while (counter < debatesArray.length) {
        const debate = debatesArray[counter];
        totalParticipants += debate.participants;
        
        // IF-ELSE condition inside while loop
        if (debate.status === "Active") {
            activatedCount++;
            output += `>> STATUS: NODE_${counter}_ACTIVATED_OK\n`;
        } else {
            output += `>> STATUS: NODE_${counter}_CLOSED\n`;
        }
        
        counter++;
    }

    output += "─────────────────────────────────────────────────────────────\n";
    output += `\nBoot Summary:\n`;
    output += `Total Nodes Processed: ${counter}\n`;
    output += `Active Nodes: ${activatedCount}\n`;
    output += `Total Participants Loaded: ${totalParticipants}\n`;
    output += `System Status: READY ✓\n`;

    showOutput(output);
}

// COMBINED LOOPS + CONDITIONS DEMO
function demoCombined() {
    let output = "🔧 COMBINED LOOPS + CONDITIONS\n";
    output += "==============================\n\n";

    output += "Categorizing debates by status using loops + conditions:\n";
    output += "─────────────────────────────────────────────────────\n\n";

    let activeDebates = [];
    let closedDebates = [];

    for (let i = 0; i < debatesArray.length; i++) {
        if (debatesArray[i].status === "Active") {
            activeDebates.push(debatesArray[i]);
        } else if (debatesArray[i].status === "Closed") {
            closedDebates.push(debatesArray[i]);
        }
    }

    output += "ACTIVE DEBATES:\n";
    activeDebates.forEach((debate, index) => {
        output += `  ${index + 1}. ${debate.title} (${debate.participants} participants)\n`;
    });

    output += `\nCLOSED DEBATES:\n`;
    closedDebates.forEach((debate, index) => {
        output += `  ${index + 1}. ${debate.title} (${debate.participants} participants)\n`;
    });

    output += `\nSTATISTICS:\n`;
    output += `Active: ${activeDebates.length} | Closed: ${closedDebates.length}\n`;
    output += `Total: ${activeDebates.length + closedDebates.length}\n`;

    showOutput(output);
}

// ===============================================
// ANALYTICS DASHBOARD FUNCTION (NEW FEATURE)
// ===============================================

function updateAnalytics() {
    // Calculate statistics
    const totalDebates = debatesArray.length;
    const activeDebates = debatesArray.filter(d => d.status === "Active").length;
    const avgRating = (debatesArray.reduce((sum, d) => sum + parseFloat(d.rating), 0) / totalDebates).toFixed(1);
    const trendingCount = debatesArray.filter(d => d.trending).length;

    // Update stats boxes
    document.getElementById("totalDebatesStats").textContent = totalDebates;
    document.getElementById("activeDebatesStats").textContent = activeDebates;
    document.getElementById("avgRatingStats").textContent = avgRating;
    document.getElementById("trendingDebatesStats").textContent = trendingCount;

    // Top Topics by participation using FOR LOOP
    let topicStats = {};
    for (let i = 0; i < debatesArray.length; i++) {
        const topic = debatesArray[i].topic;
        topicStats[topic] = (topicStats[topic] || 0) + debatesArray[i].participants;
    }

    let topicsHTML = '';
    let topicEntries = Object.entries(topicStats).sort((a, b) => b[1] - a[1]);
    for (let i = 0; i < Math.min(5, topicEntries.length); i++) {
        const percent = Math.round((topicEntries[i][1] / debatesArray.reduce((sum, d) => sum + d.participants, 0)) * 100);
        topicsHTML += `
            <div class="flex items-center justify-between">
                <span class="text-slate-400">${topicEntries[i][0]}</span>
                <div class="flex items-center gap-2">
                    <div class="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-purple-600 to-cyan-600" style="width: ${percent}%"></div>
                    </div>
                    <span class="text-cyan-400 font-bold text-sm">${percent}%</span>
                </div>
            </div>
        `;
    }
    document.getElementById("topicsList").innerHTML = topicsHTML;

    // Difficulty Distribution using WHILE LOOP
    let difficultyStats = { "Beginner": 0, "Intermediate": 0, "Advanced": 0 };
    let whileIndex = 0;
    while (whileIndex < debatesArray.length) {
        const difficulty = debatesArray[whileIndex].difficulty;
        if (difficultyStats[difficulty] !== undefined) {
            difficultyStats[difficulty]++;
        }
        whileIndex++;
    }

    let difficultyHTML = '';
    const difficulties = ["Beginner", "Intermediate", "Advanced"];
    const colors = ["bg-green-600/30 text-green-400", "bg-blue-600/30 text-blue-400", "bg-red-600/30 text-red-400"];
    for (let i = 0; i < difficulties.length; i++) {
        const count = difficultyStats[difficulties[i]];
        difficultyHTML += `
            <div class="flex items-center justify-between p-3 rounded-lg ${colors[i]}">
                <span class="font-semibold">${difficulties[i]}</span>
                <span class="text-lg font-bold">${count} debates</span>
            </div>
        `;
    }
    document.getElementById("difficultyList").innerHTML = difficultyHTML;
}
    const bo = document.getElementById("outputBox");
    const textEl = document.getElementById("outputText");
    textEl.textContent = text;
    box.classList.remove("hidden");
    box.scrollIntoView({ behavior: "smooth" });


// ===============================================
// EVENT LISTENERS & INITIALIZATION
// ===============================================

document.addEventListener("DOMContentLoaded", () => {
    // Add Debate Button
    document.getElementById("addDebateBtn").addEventListener("click", addDebate);

    // Filter Buttons
    document.getElementById("filterTopic").addEventListener("change", applyFilters);
    document.getElementById("filterAuthor").addEventListener("input", applyFilters);
    document.getElementById("filterStatus").addEventListener("change", applyFilters);
    document.getElementById("filterKeyword").addEventListener("input", applyFilters);
    document.getElementById("filterDifficulty").addEventListener("change", applyFilters);
    document.getElementById("filterRating").addEventListener("change", applyFilters);
    document.getElementById("filterTrending").addEventListener("change", applyFilters);

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        document.getElementById("filterTopic").value = "";
        document.getElementById("filterAuthor").value = "";
        document.getElementById("filterStatus").value = "";
        document.getElementById("filterKeyword").value = "";
        document.getElementById("filterDifficulty").value = "";
        document.getElementById("filterRating").value = "";
        document.getElementById("filterTrending").value = "";
        displayDebates();
    });

    // Control Structures Demo Buttons
    document.getElementById("demoIfElseBtn").addEventListener("click", demoIfElse);
    document.getElementById("demoForLoopBtn").addEventListener("click", demoForLoop);
    document.getElementById("demoWhileLoopBtn").addEventListener("click", demoWhileLoop);
    document.getElementById("demoCombinedBtn").addEventListener("click", demoCombined);

    // Edit Modal
    document.getElementById("updateDebateBtn").addEventListener("click", updateDebate);
    document.getElementById("closeModalBtn").addEventListener("click", () => {
        document.getElementById("editModal").classList.remove("active");
    });
    document.getElementById("cancelEditBtn").addEventListener("click", () => {
        document.getElementById("editModal").classList.remove("active");
    });

    // Close modal when clicking outside
    window.addEventListener("click", (e) => {
        const modal = document.getElementById("editModal");
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener("click", () => {
            console.log("Mobile menu clicked");
        });
    }

    // Initial display
    displayDebates();
    updateAnalytics();
    console.log("✅ Lab Task 4 Initialized!");
    console.log("📊 Debates Array:", debatesArray);
});