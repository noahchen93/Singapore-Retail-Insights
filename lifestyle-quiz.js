document.addEventListener('DOMContentLoaded', function() {
    // Quiz Questions
    const quizQuestions = [
        {
            id: 1,
            question: "How do you prefer to spend your weekend?",
            options: [
                { text: "Exploring new cafes and restaurants", value: "young-professional" },
                { text: "Family activities and shopping trips", value: "family" },
                { text: "Community events and traditional markets", value: "elderly" },
                { text: "High-end dining and cultural experiences", value: "expatriate" }
            ]
        },
        {
            id: 2,
            question: "Which factor is most important when making a purchase?",
            options: [
                { text: "Brand reputation and trendiness", value: "young-professional" },
                { text: "Value for money and practical benefits", value: "family" },
                { text: "Familiarity and trusted quality", value: "elderly" },
                { text: "Premium quality and exceptional service", value: "expatriate" }
            ]
        },
        {
            id: 3,
            question: "What's your preferred shopping method?",
            options: [
                { text: "Mobile apps and online platforms", value: "young-professional" },
                { text: "Mix of online research and in-store shopping", value: "family" },
                { text: "Physical stores with personal service", value: "elderly" },
                { text: "High-end malls and premium brand stores", value: "expatriate" }
            ]
        },
        {
            id: 4,
            question: "How do you typically pay for purchases?",
            options: [
                { text: "Digital wallets (PayLah!, GrabPay, etc.)", value: "young-professional" },
                { text: "Credit cards with family benefits", value: "family" },
                { text: "Cash or NETS for most transactions", value: "elderly" },
                { text: "Premium credit cards with rewards", value: "expatriate" }
            ]
        },
        {
            id: 5,
            question: "Which of these values most influences your buying decisions?",
            options: [
                { text: "Innovation and experiences", value: "young-professional" },
                { text: "Family needs and practical considerations", value: "family" },
                { text: "Tradition and reliability", value: "elderly" },
                { text: "Quality and exclusivity", value: "expatriate" }
            ]
        }
    ];

    // Consumer Profiles for Quiz Results
    const consumerProfiles = {
        "young-professional": {
            title: "Urban Trendsetter",
            description: "You're a tech-savvy urban dweller who values experiences, convenience, and staying on top of the latest trends. You're likely to embrace digital payment methods and enjoy discovering new brands and concepts.",
            recommendations: [
                "Explore Orchard Road's concept stores and pop-ups",
                "Check out new dining concepts in Telok Ayer and Tanjong Pagar",
                "Try contactless payment services like PayLah! for convenience",
                "Look into subscription services for regular essentials",
                "Visit Funan Mall for tech and lifestyle innovations"
            ]
        },
        "family": {
            title: "Savvy Family Planner",
            description: "You prioritize value, quality, and family needs in your shopping decisions. You research thoroughly before making purchases and appreciate retailers that offer convenience for busy family schedules.",
            recommendations: [
                "Join family-oriented loyalty programs with practical rewards",
                "Explore suburban malls like Jurong East for family-friendly shopping",
                "Use price comparison tools for major household purchases",
                "Check out bulk buying options for everyday essentials",
                "Look into family membership packages at attractions and services"
            ]
        },
        "elderly": {
            title: "Traditional Community Connection",
            description: "You value trusted brands, personal service, and community connections. You prefer physical stores where you can interact with staff and inspect products personally.",
            recommendations: [
                "Visit neighborhood shops and traditional markets for personalized service",
                "Look into senior discount programs at major retailers",
                "Explore community centers for local shopping and social events",
                "Consider guided digital shopping assistance for online purchases",
                "Visit established department stores with traditional service values"
            ]
        },
        "expatriate": {
            title: "Global Taste Ambassador",
            description: "You appreciate premium quality, exceptional service, and international brands. Your cosmopolitan outlook influences your shopping choices, favoring exclusive experiences and sophisticated options.",
            recommendations: [
                "Explore luxury boutiques at Marina Bay Sands and Orchard Road",
                "Join premium customer programs at high-end department stores",
                "Check out international gourmet markets and specialty food shops",
                "Consider concierge shopping services for personalized experiences",
                "Visit design-focused retailers at Dempsey Hill and Tanglin"
            ]
        }
    };

    // Quiz Elements
    const startQuiz = document.getElementById('start-quiz');
    const quizStart = document.getElementById('quiz-start');
    const quizQuestions2 = document.getElementById('quiz-questions');
    const quizResult = document.getElementById('quiz-result');
    const restartQuiz = document.getElementById('restart-quiz');
    
    // Quiz State
    let currentQuestion = 0;
    let answers = [];
    
    // Start Quiz
    startQuiz.addEventListener('click', function() {
        quizStart.classList.add('hidden');
        quizQuestions2.classList.remove('hidden');
        showQuestion(0);
    });
    
    // Restart Quiz
    restartQuiz.addEventListener('click', function() {
        quizResult.classList.add('hidden');
        quizStart.classList.remove('hidden');
        currentQuestion = 0;
        answers = [];
    });
    
    // Show Question
    function showQuestion(index) {
        const question = quizQuestions[index];
        
        // Create question container
        quizQuestions2.innerHTML = `
            <div class="mb-6">
                <div class="progress-indicator">
                    <div class="bar" style="width: ${(index + 1) / quizQuestions.length * 100}%"></div>
                </div>
                <h3 class="text-lg font-semibold mb-4">${question.question}</h3>
                <div class="options-container">
                    ${question.options.map((option, i) => `
                        <div class="quiz-option flex justify-between items-center" data-value="${option.value}">
                            <span>${option.text}</span>
                            <div class="radio"></div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="flex justify-between">
                ${index > 0 ? '<button class="btn-secondary prev-question">Previous</button>' : '<div></div>'}
                <button class="btn-primary next-question" disabled>Next</button>
            </div>
        `;
        
        // Add event listeners to options
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.addEventListener('click', function() {
                // Remove selected class from all options
                options.forEach(opt => opt.classList.remove('selected'));
                
                // Add selected class to clicked option
                this.classList.add('selected');
                
                // Enable next button
                document.querySelector('.next-question').disabled = false;
            });
        });
        
        // Add event listener to next button
        const nextButton = document.querySelector('.next-question');
        nextButton.addEventListener('click', function() {
            // Save answer
            const selectedOption = document.querySelector('.quiz-option.selected');
            answers[index] = selectedOption.getAttribute('data-value');
            
            // Go to next question or show result
            if (index < quizQuestions.length - 1) {
                showQuestion(index + 1);
            } else {
                showResult();
            }
        });
        
        // Add event listener to previous button
        const prevButton = document.querySelector('.prev-question');
        if (prevButton) {
            prevButton.addEventListener('click', function() {
                showQuestion(index - 1);
            });
        }
    }
    
    // Show Result
    function showResult() {
        // Count frequencies of each profile
        const profileCounts = answers.reduce((acc, profile) => {
            acc[profile] = (acc[profile] || 0) + 1;
            return acc;
        }, {});
        
        // Find most frequent profile
        let topProfile = Object.keys(profileCounts).reduce((a, b) => 
            profileCounts[a] > profileCounts[b] ? a : b
        );
        
        // Get profile data
        const profile = consumerProfiles[topProfile];
        
        // Display result
        document.getElementById('profile-title').textContent = profile.title;
        document.getElementById('profile-description').textContent = profile.description;
        
        const recommendationsEl = document.getElementById('recommendations');
        recommendationsEl.innerHTML = profile.recommendations.map(rec => 
            `<li class="flex items-start">
                <i data-lucide="check-circle" class="w-4 h-4 text-red-500 mr-2 flex-shrink-0 mt-0.5"></i>
                <span>${rec}</span>
            </li>`
        ).join('');
        
        // Hide questions and show result
        quizQuestions2.classList.add('hidden');
        quizResult.classList.remove('hidden');
        
        // Initialize Lucide icons for the newly added content
        lucide.createIcons();
    }
});
