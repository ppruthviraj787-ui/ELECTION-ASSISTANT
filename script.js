/* ========================================
   CIVICMIND AI — Full Intelligence System
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // Navigation
    // ========================================
    const nav = document.getElementById('main-nav');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navAnchors = document.querySelectorAll('.nav-links a');

    // Scroll effect
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNavLink();
    });

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    navAnchors.forEach(a => {
        a.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // Active nav link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.section, #hero');
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top) {
                current = section.id;
            }
        });
        navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('data-section') === current);
        });
    }

    // ========================================
    // Animated Counters
    // ========================================
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.round(target * eased);
                if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
        });
    }

    // Intersection Observer for counters
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) heroObserver.observe(heroStats);

    // ========================================
    // Scroll Animations
    // ========================================
    const animatedElements = document.querySelectorAll('.overview-card, .step-card, .faq-item');
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay || 0) || (i * 80);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => scrollObserver.observe(el));

    // ========================================
    // Timeline
    // ========================================
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineProgressFill = document.getElementById('timeline-progress-fill');

    timelineItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Remove active from all
            timelineItems.forEach(ti => ti.classList.remove('active'));
            // Mark previous as completed
            timelineItems.forEach((ti, i) => {
                ti.classList.toggle('completed', i < index);
            });
            // Set active
            item.classList.add('active');
            // Update progress
            const progress = ((index + 1) / timelineItems.length) * 100;
            timelineProgressFill.style.height = progress + '%';
        });
    });

    // ========================================
    // Voting Steps — Checklist
    // ========================================
    const stepChecks = document.querySelectorAll('.step-checkbox input');
    const stepsProgressFill = document.getElementById('steps-progress-fill');
    const stepsProgressText = document.getElementById('steps-progress-text');

    function updateStepsProgress() {
        const checked = document.querySelectorAll('.step-checkbox input:checked').length;
        const total = stepChecks.length;
        const percent = (checked / total) * 100;
        stepsProgressFill.style.width = percent + '%';
        stepsProgressText.textContent = `${checked} of ${total} steps completed`;

        // Update card styles
        stepChecks.forEach(cb => {
            const card = cb.closest('.step-card');
            card.classList.toggle('completed', cb.checked);
        });

        // Save progress
        localStorage.setItem('election-steps', JSON.stringify(
            Array.from(stepChecks).map(cb => cb.checked)
        ));
    }

    // Load saved progress
    const savedSteps = JSON.parse(localStorage.getItem('election-steps') || '[]');
    stepChecks.forEach((cb, i) => {
        if (savedSteps[i]) cb.checked = true;
        cb.addEventListener('change', updateStepsProgress);
    });
    updateStepsProgress();

    // ========================================
    // Election Types Tabs
    // ========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const typePanels = document.querySelectorAll('.type-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            typePanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('panel-' + tab).classList.add('active');
        });
    });

    // ========================================
    // FAQ Accordion
    // ========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all
            faqItems.forEach(fi => {
                fi.classList.remove('active');
                fi.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            // Open clicked if wasn't active
            if (!isActive) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ========================================
    // Quiz
    // ========================================
    const quizQuestions = [
        {
            question: "What is the minimum voting age in the United States?",
            options: ["16 years", "18 years", "21 years", "25 years"],
            correct: 1,
            explanation: "The 26th Amendment to the U.S. Constitution established 18 as the minimum voting age for all elections."
        },
        {
            question: "How many electoral votes are needed to win the presidential election?",
            options: ["200", "270", "300", "538"],
            correct: 1,
            explanation: "A candidate needs 270 out of 538 total electoral votes to win the presidency."
        },
        {
            question: "How often are members of the House of Representatives elected?",
            options: ["Every year", "Every 2 years", "Every 4 years", "Every 6 years"],
            correct: 1,
            explanation: "All 435 House seats are up for election every 2 years, giving voters frequent chances to change representation."
        },
        {
            question: "What is a caucus?",
            options: [
                "A type of ballot counting machine",
                "A meeting where party members gather to select candidates",
                "A government oversight committee",
                "The final vote count certification"
            ],
            correct: 1,
            explanation: "A caucus is a meeting of party members who gather to discuss and select their preferred candidates, rather than using a standard ballot."
        },
        {
            question: "How long is a U.S. Senator's term?",
            options: ["2 years", "4 years", "6 years", "8 years"],
            correct: 2,
            explanation: "Senators serve 6-year terms, with roughly one-third of the Senate up for election every 2 years."
        },
        {
            question: "What does 'gerrymandering' refer to?",
            options: [
                "Illegal campaign funding",
                "Manipulating district boundaries for political advantage",
                "Counting votes by hand",
                "Early voting procedures"
            ],
            correct: 1,
            explanation: "Gerrymandering is the practice of drawing electoral district boundaries to give a political advantage to one party or group."
        },
        {
            question: "What is a 'midterm election'?",
            options: [
                "An election held in the middle of a candidate's term",
                "A federal election held halfway through a presidential term",
                "A special election to fill a vacancy",
                "A primary election held in the summer"
            ],
            correct: 1,
            explanation: "Midterm elections are held two years after a presidential election, covering all House seats and one-third of Senate seats."
        },
        {
            question: "What is a provisional ballot?",
            options: [
                "A ballot used for early voting",
                "A ballot given when a voter's eligibility is in question",
                "A ballot that counts as two votes",
                "A ballot used for mail-in voting"
            ],
            correct: 1,
            explanation: "A provisional ballot is used when a voter's eligibility cannot be confirmed at the polling place. It is set aside and verified after Election Day."
        },
        {
            question: "Which amendment abolished poll taxes in federal elections?",
            options: ["15th Amendment", "19th Amendment", "24th Amendment", "26th Amendment"],
            correct: 2,
            explanation: "The 24th Amendment (1964) prohibited poll taxes in federal elections, removing a barrier that disproportionately affected minority and low-income voters."
        },
        {
            question: "What happens if no presidential candidate wins 270 electoral votes?",
            options: [
                "The Supreme Court decides",
                "A new election is held",
                "The House of Representatives votes",
                "The sitting president remains in office"
            ],
            correct: 2,
            explanation: "Under the 12th Amendment, if no candidate reaches 270 electoral votes, the House of Representatives selects the President, with each state delegation getting one vote."
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const quizStart = document.getElementById('quiz-start');
    const quizStartBtn = document.getElementById('quiz-start-btn');
    const quizQuestionArea = document.getElementById('quiz-question-area');
    const quizResults = document.getElementById('quiz-results');
    const quizQuestionNum = document.getElementById('quiz-question-num');
    const quizScoreDisplay = document.getElementById('quiz-score-display');
    const quizProgressFill = document.getElementById('quiz-progress-fill');
    const quizQuestionText = document.getElementById('quiz-question-text');
    const quizOptions = document.getElementById('quiz-options');
    const quizFeedback = document.getElementById('quiz-feedback');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackText = document.getElementById('feedback-text');
    const quizNextBtn = document.getElementById('quiz-next-btn');
    const quizRetryBtn = document.getElementById('quiz-retry-btn');
    const resultsScore = document.getElementById('results-score');
    const resultsMessage = document.getElementById('results-message');
    const resultsDetail = document.getElementById('results-detail');
    const resultsRingCircle = document.getElementById('results-ring-circle');

    function startQuiz() {
        currentQuestion = 0;
        score = 0;
        answered = false;
        quizStart.classList.add('hidden');
        quizResults.classList.add('hidden');
        quizQuestionArea.classList.remove('hidden');
        loadQuestion();
    }

    function loadQuestion() {
        answered = false;
        const q = quizQuestions[currentQuestion];
        quizQuestionNum.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
        quizScoreDisplay.textContent = `Score: ${score}`;
        quizProgressFill.style.width = ((currentQuestion + 1) / quizQuestions.length * 100) + '%';
        quizQuestionText.textContent = q.question;
        quizFeedback.classList.add('hidden');

        const letters = ['A', 'B', 'C', 'D'];
        quizOptions.innerHTML = q.options.map((opt, i) => `
            <button class="quiz-option" data-index="${i}">
                <span class="option-letter">${letters[i]}</span>
                <span>${opt}</span>
            </button>
        `).join('');

        // Add click listeners
        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', () => selectAnswer(parseInt(btn.dataset.index)));
        });
    }

    function selectAnswer(index) {
        if (answered) return;
        answered = true;

        const q = quizQuestions[currentQuestion];
        const options = document.querySelectorAll('.quiz-option');

        // Highlight correct and incorrect
        options.forEach((opt, i) => {
            opt.style.cursor = 'default';
            if (i === q.correct) {
                opt.classList.add('correct');
            } else if (i === index && index !== q.correct) {
                opt.classList.add('incorrect');
            }
        });

        // Update score
        if (index === q.correct) {
            score++;
            feedbackIcon.textContent = '🎉';
            feedbackText.textContent = `Correct! ${q.explanation}`;
        } else {
            feedbackIcon.textContent = '❌';
            feedbackText.textContent = `Not quite. ${q.explanation}`;
        }

        quizFeedback.classList.remove('hidden');
        quizNextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next Question';
    }

    quizStartBtn.addEventListener('click', startQuiz);

    quizNextBtn.addEventListener('click', () => {
        currentQuestion++;
        if (currentQuestion >= quizQuestions.length) {
            showResults();
        } else {
            loadQuestion();
        }
    });

    function showResults() {
        quizQuestionArea.classList.add('hidden');
        quizResults.classList.remove('hidden');

        resultsScore.textContent = `${score}/${quizQuestions.length}`;

        const circumference = 2 * Math.PI * 54; // r=54
        const offset = circumference - (score / quizQuestions.length) * circumference;
        setTimeout(() => {
            resultsRingCircle.style.strokeDashoffset = offset;
            resultsRingCircle.style.transition = 'stroke-dashoffset 1.5s ease';
        }, 100);

        if (score === quizQuestions.length) {
            resultsMessage.textContent = '🏆 Perfect Score!';
            resultsDetail.textContent = "You're an election expert! You've demonstrated outstanding knowledge of the democratic process.";
        } else if (score >= 8) {
            resultsMessage.textContent = '🌟 Excellent!';
            resultsDetail.textContent = "Great job! You have a strong understanding of how elections work.";
        } else if (score >= 6) {
            resultsMessage.textContent = '👍 Good Work!';
            resultsDetail.textContent = "You have solid knowledge, but there's always more to learn about elections.";
        } else if (score >= 4) {
            resultsMessage.textContent = '📚 Keep Learning!';
            resultsDetail.textContent = "You're on the right track. Review the sections above to strengthen your knowledge.";
        } else {
            resultsMessage.textContent = '🌱 Getting Started';
            resultsDetail.textContent = "No worries! Explore the guide above and try again — every expert was once a beginner.";
        }
    }

    quizRetryBtn.addEventListener('click', startQuiz);

    // ========================================
    // Chat Assistant
    // ========================================
    const chatToggle = document.getElementById('chat-toggle');
    const chatPanel = document.getElementById('chat-panel');
    const chatClose = document.getElementById('chat-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');

    // Knowledge base for the assistant
    const knowledgeBase = [
        {
            keywords: ['register', 'registration', 'sign up', 'enroll'],
            response: "To register to vote, you have several options:\n\n• **Online**: Visit your state's voter registration website\n• **By Mail**: Download and submit a National Voter Registration Form\n• **In Person**: Visit your local election office, DMV, or during certain government transactions\n\nYou'll need your name, address, date of birth, and the last 4 digits of your SSN or driver's license number. Most states require registration 15-30 days before an election."
        },
        {
            keywords: ['electoral college', 'electors', '270', '538'],
            response: "The Electoral College is how America elects its President:\n\n• There are **538 total electors** across all 50 states + DC\n• Each state gets electors equal to its Congressional representation\n• A candidate needs **270 electoral votes** to win\n• Most states use a **winner-take-all** system\n• Maine and Nebraska split their electoral votes by congressional district\n\nIf no candidate reaches 270, the House of Representatives chooses the President."
        },
        {
            keywords: ['election day', 'when', 'date', 'what day'],
            response: "**Election Day** in the United States is held on the **first Tuesday after the first Monday in November**. For presidential elections, this occurs every 4 years (next: November 2028). Midterm elections fall in even-numbered years between presidential elections.\n\nMany states also offer **early voting** that begins 1-4 weeks before Election Day, and **mail-in voting** with various deadlines depending on your state."
        },
        {
            keywords: ['id', 'identification', 'documents', 'need to bring'],
            response: "Voter ID requirements vary by state:\n\n• **Strict Photo ID**: Must show government-issued photo ID (e.g., driver's license, passport)\n• **Non-Strict Photo ID**: Photo ID requested but alternatives available\n• **Non-Photo ID**: Bank statement, utility bill, or other non-photo document accepted\n• **No ID Requirement**: Some states don't require ID to vote\n\nCommon accepted IDs include driver's license, state ID card, U.S. passport, and military ID. Check your state's specific requirements well before Election Day."
        },
        {
            keywords: ['absentee', 'mail', 'mail-in', 'vote by mail', 'remote'],
            response: "**Mail-in / Absentee Voting** allows you to vote without visiting a polling station:\n\n• Some states automatically mail ballots to all registered voters\n• Others require you to request an absentee ballot\n• You'll need a valid reason in some states (illness, travel, etc.)\n• Ballots must be returned by the deadline — either postmarked by Election Day or received by a specific date\n\nYou can often track your ballot's status online through your state's election website."
        },
        {
            keywords: ['primary', 'primaries', 'caucus', 'nomination'],
            response: "**Primaries and Caucuses** are how parties select their nominees:\n\n• **Primary Elections**: Voters cast ballots (like a general election) to choose party candidates\n  - *Open Primary*: Any registered voter can participate\n  - *Closed Primary*: Only registered party members can vote\n• **Caucuses**: Party members gather in meetings to discuss and select candidates through rounds of voting\n\nPrimaries typically run from February through June before a presidential election year."
        },
        {
            keywords: ['ballot', 'ballot measure', 'proposition', 'referendum', 'initiative'],
            response: "**Ballot measures** let voters decide directly on policy:\n\n• **Initiatives**: Citizens collect signatures to put a new law on the ballot\n• **Referendums**: Legislature refers a proposed law to voters for approval\n• **Constitutional Amendments**: Proposals to change the state constitution\n• **Bond Measures**: Proposals for government borrowing for specific projects\n\nThey appear alongside candidate races on your ballot. Research them ahead of time using your state's voter guide!"
        },
        {
            keywords: ['right', 'rights', 'polling', 'poll worker', 'intimidation'],
            response: "As a voter, you have important **rights at the polling station**:\n\n• ✅ Vote by secret ballot\n• ✅ Get assistance if you have a disability\n• ✅ Request a new ballot if you make a mistake\n• ✅ Cast a provisional ballot if your eligibility is questioned\n• ✅ Vote without intimidation or interference\n• ✅ Stay in line and vote even if polls officially close\n• ✅ Bring notes or a sample ballot for reference\n\nIf you experience issues, contact the Election Protection Hotline: 1-866-OUR-VOTE."
        },
        {
            keywords: ['recount', 'count', 'result', 'audit', 'certification'],
            response: "After polls close, the **vote counting and certification** process begins:\n\n1. **Initial Count**: Ballots are tallied at each precinct\n2. **Canvassing**: Local election boards verify and reconcile totals\n3. **Audits**: Many jurisdictions conduct post-election audits\n4. **Recounts**: Triggered automatically or by request when margins are narrow\n5. **Certification**: Official results are certified by the state's election authority\n\nThis process can take days to weeks, especially for close races or states with significant mail-in voting."
        },
        {
            keywords: ['midterm', 'mid-term', 'off year', 'congress'],
            response: "**Midterm elections** happen halfway through a president's term:\n\n• All **435 House of Representatives** seats are on the ballot\n• About **⅓ of Senate** seats (33 or 34) are contested\n• Many **governor** races and **state legislature** elections also occur\n• Historically, the president's party tends to *lose* seats in midterms\n\nMidterms are crucial because they can shift the balance of power in Congress, affecting what legislation can pass."
        }
    ];

    function toggleChat() {
        chatPanel.classList.toggle('hidden');
        const badge = document.querySelector('.chat-badge');
        if (badge) badge.style.display = 'none';
        if (!chatPanel.classList.contains('hidden')) {
            chatInput.focus();
        }
    }

    chatToggle.addEventListener('click', toggleChat);
    chatClose.addEventListener('click', () => chatPanel.classList.add('hidden'));

    function addMessage(text, type) {
        const msg = document.createElement('div');
        msg.className = `chat-message ${type}`;

        const avatar = type === 'bot' ? '🗳️' : '👤';
        // Convert markdown bold to HTML
        const formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>')
            .replace(/• /g, '&bull; ');

        msg.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <p>${formattedText}</p>
            </div>
        `;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addTypingIndicator() {
        const typing = document.createElement('div');
        typing.className = 'chat-message bot';
        typing.id = 'typing-indicator';
        typing.innerHTML = `
            <div class="message-avatar">🗳️</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
    }

    function getResponse(query) {
        const lowerQuery = query.toLowerCase();

        // Find best matching knowledge
        let bestMatch = null;
        let bestScore = 0;

        knowledgeBase.forEach(item => {
            let matchScore = 0;
            item.keywords.forEach(keyword => {
                if (lowerQuery.includes(keyword)) {
                    matchScore += keyword.length; // Longer keyword matches scored higher
                }
            });
            if (matchScore > bestScore) {
                bestScore = matchScore;
                bestMatch = item;
            }
        });

        if (bestMatch && bestScore > 0) {
            return bestMatch.response;
        }

        // Fallback responses
        if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
            return "Hello! 👋 I'm here to help you learn about the election process. You can ask me about voter registration, the Electoral College, different types of elections, your voting rights, and much more. What would you like to know?";
        }

        if (lowerQuery.includes('thank') || lowerQuery.includes('thanks')) {
            return "You're welcome! 😊 Remember, an informed voter is an empowered voter. Feel free to ask me anything else about the election process!";
        }

        return "I'm focused on election education, and I may not have specific information on that topic. Here are some things I can help with:\n\n• **Voter registration** — how to register and verify\n• **Electoral College** — how it works\n• **Election Day** — when and what to expect\n• **Voter ID requirements** — what you need\n• **Primary elections** — party nominations\n• **Your voting rights** — know your protections\n\nTry asking about any of these topics!";
    }

    function handleSend() {
        const query = chatInput.value.trim();
        if (!query) return;

        addMessage(query, 'user');
        chatInput.value = '';

        // Show typing indicator
        addTypingIndicator();

        // Simulate thinking delay
        setTimeout(() => {
            removeTypingIndicator();
            const response = getResponse(query);
            addMessage(response, 'bot');
        }, 800 + Math.random() * 700);
    }

    chatSend.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Quick action buttons
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.dataset.query;
            chatInput.value = query;
            handleSend();
        });
    });

    // ========================================
    // Smooth reveal for step/faq cards  
    // ========================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.step-card, .faq-item').forEach(el => {
        revealObserver.observe(el);
    });
});
