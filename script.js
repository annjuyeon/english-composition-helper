// Collection of Korean sentences with English translations for English study
const studySentences = [
    {
        korean: "위대한 일을 하려면 자신이 하는 일을 사랑해야 한다.",
        english: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        grammarTips: [
            "Use 'The only way to...' for expressing the sole method",
            "Remember to use 'what you do' instead of 'what you are doing'",
            "This is a conditional sentence using 'if' (implied)"
        ]
    },
    {
        korean: "성공은 최종이 아니고, 실패는 치명적이지 않다. 중요한 것은 계속 나아가는 용기다.",
        english: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
        grammarTips: [
            "Use 'is not' instead of 'isn't' for formal writing",
            "Remember the colon (:) to connect related ideas",
            "Use 'that counts' to emphasize importance"
        ]
    },
    {
        korean: "미래는 자신의 꿈의 아름다움을 믿는 사람들의 것이다.",
        english: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt",
        grammarTips: [
            "Use 'belongs to' for possession",
            "Remember 'who' for people (not 'which')",
            "Use 'the beauty of' to describe a quality"
        ]
    }
];

// DOM elements
const koreanSentenceElement = document.getElementById('korean-sentence');
const sentenceAuthorElement = document.getElementById('sentence-author');
const englishCompositionElement = document.getElementById('english-composition');
const checkBtn = document.getElementById('check-btn');
const showAnswerBtn = document.getElementById('show-answer-btn');
const clearBtn = document.getElementById('clear-btn');
const resultSection = document.getElementById('result-section');
const feedbackElement = document.getElementById('feedback');
const correctAnswerElement = document.getElementById('correct-answer');
const englishAnswerElement = document.getElementById('english-answer');
const newSentenceBtn = document.getElementById('new-sentence-btn');
const shareBtn = document.getElementById('share-btn');
const currentDateElement = document.getElementById('current-date');
const nextUpdateElement = document.getElementById('next-update');
const studyStatsElement = document.getElementById('study-stats');

// Study statistics
let studyStats = {
    todayCount: 0,
    totalAttempts: 0,
    correctAnswers: 0
};

// Current sentence
let currentSentence = null;

// Display the sentence
function displaySentence(sentence) {
    currentSentence = sentence;
    koreanSentenceElement.textContent = sentence.korean;
    sentenceAuthorElement.textContent = sentence.author;
    
    // Clear previous results
    resultSection.style.display = 'none';
    englishCompositionElement.value = '';
}

// Get a random sentence
function getRandomSentence() {
    return studySentences[Math.floor(Math.random() * studySentences.length)];
}

// Update date information
function updateDateInfo() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    currentDateElement.textContent = today.toLocaleDateString('ko-KR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    nextUpdateElement.textContent = tomorrow.toLocaleDateString('ko-KR', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });
}

// Update study statistics
function updateStudyStats() {
    studyStatsElement.textContent = `오늘: ${studyStats.todayCount}문장 학습`;
}

// Load study statistics from localStorage
function loadStudyStats() {
    const saved = localStorage.getItem('studyStats');
    if (saved) {
        studyStats = JSON.parse(saved);
    }
    updateStudyStats();
}

// Save study statistics to localStorage
function saveStudyStats() {
    localStorage.setItem('studyStats', JSON.stringify(studyStats));
}

// Generate grammar advice based on user's answer
function generateGrammarAdvice(userAnswer, correctAnswer) {
    const advice = [];
    
    // Convert to lowercase for comparison
    const userLower = userAnswer.toLowerCase();
    const correctLower = correctAnswer.toLowerCase();
    
    // Check for missing articles
    if (correctLower.includes(' the ') && !userLower.includes(' the ')) {
        advice.push(`🔤 <strong>Missing Article:</strong> You need "the" for specific nouns`);
    }
    
    // Check for verb agreement issues
    if (userLower.includes(' is ') && correctLower.includes(' are ')) {
        advice.push(`📝 <strong>Verb Agreement:</strong> Use "are" for plural subjects`);
    }
    
    // Check for missing prepositions
    const prepositions = ['in', 'on', 'at', 'to', 'for', 'with', 'by', 'of'];
    prepositions.forEach(prep => {
        if (correctLower.includes(` ${prep} `) && !userLower.includes(` ${prep} `)) {
            advice.push(`🔗 <strong>Missing Preposition:</strong> Consider using "${prep}"`);
        }
    });
    
    // Add specific grammar tips for this sentence
    if (currentSentence.grammarTips) {
        currentSentence.grammarTips.forEach(tip => {
            advice.push(`📚 <strong>Grammar Tip:</strong> ${tip}`);
        });
    }
    
    return advice;
}

// Check user's English composition
function checkComposition() {
    const userAnswer = englishCompositionElement.value.trim();
    const correctAnswer = currentSentence.english;
    
    if (!userAnswer) {
        feedbackElement.textContent = "영어로 번역을 입력해주세요.";
        feedbackElement.className = "feedback incorrect";
        resultSection.style.display = 'block';
        return;
    }
    
    studyStats.totalAttempts++;
    
    // Simple similarity check
    const similarity = calculateSimilarity(userAnswer.toLowerCase(), correctAnswer.toLowerCase());
    
    if (similarity >= 0.8) {
        feedbackElement.textContent = "🎉 훌륭합니다! 정답에 가깝습니다!";
        feedbackElement.className = "feedback correct";
        studyStats.correctAnswers++;
    } else if (similarity >= 0.6) {
        feedbackElement.textContent = "👍 좋은 시도입니다! 조금 더 노력해보세요.";
        feedbackElement.className = "feedback partial";
        
        // Show user's answer and corrections
        feedbackElement.innerHTML += `<br><br><strong>📝 당신의 답변:</strong> "${userAnswer}"`;
        
        // Add specific grammar corrections
        const grammarAdvice = generateGrammarAdvice(userAnswer, correctAnswer);
        if (grammarAdvice.length > 0) {
            feedbackElement.innerHTML += `<br><br><strong>🔧 구체적인 문법 교정:</strong><br>${grammarAdvice.slice(0, 3).join('<br>')}`;
        }
    } else {
        feedbackElement.textContent = "💡 다시 한번 생각해보세요. 아래의 문법 교정을 참고하세요.";
        feedbackElement.className = "feedback incorrect";
        
        // Show user's answer and corrections
        feedbackElement.innerHTML += `<br><br><strong>📝 당신의 답변:</strong> "${userAnswer}"`;
        
        // Add comprehensive grammar corrections
        const grammarAdvice = generateGrammarAdvice(userAnswer, correctAnswer);
        if (grammarAdvice.length > 0) {
            feedbackElement.innerHTML += `<br><br><strong>🔧 문법 교정:</strong><br>${grammarAdvice.slice(0, 4).join('<br>')}`;
        }
    }
    
    resultSection.style.display = 'block';
    saveStudyStats();
}

// Calculate similarity between two strings
function calculateSimilarity(str1, str2) {
    const words1 = str1.split(' ').filter(word => word.length > 2);
    const words2 = str2.split(' ').filter(word => word.length > 2);
    
    if (words1.length === 0 || words2.length === 0) return 0;
    
    const commonWords = words1.filter(word => words2.includes(word));
    return commonWords.length / Math.max(words1.length, words2.length);
}

// Show correct answer
function showCorrectAnswer() {
    englishAnswerElement.textContent = currentSentence.english;
    correctAnswerElement.style.display = 'block';
    
    // Add grammar tips when showing the answer
    if (currentSentence.grammarTips) {
        const tipsHtml = currentSentence.grammarTips.map(tip => `• ${tip}`).join('<br>');
        correctAnswerElement.innerHTML += `<br><br><strong>📚 이 문장의 문법 포인트:</strong><br>${tipsHtml}`;
    }
}

// Clear composition
function clearComposition() {
    englishCompositionElement.value = '';
    resultSection.style.display = 'none';
}

// Share functionality
function shareSentence() {
    const shareText = `한국어: "${currentSentence.korean}"\n영어: "${currentSentence.english}"\n\nEnglish Study Helper에서 공유`;
    
    if (navigator.share) {
        navigator.share({
            title: 'English Study Helper',
            text: shareText,
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('문장이 클립보드에 복사되었습니다!');
        }).catch(() => {
            prompt('이 문장을 복사하세요:', shareText);
        });
    }
}

// Event listeners
checkBtn.addEventListener('click', checkComposition);
showAnswerBtn.addEventListener('click', showCorrectAnswer);
clearBtn.addEventListener('click', clearComposition);

newSentenceBtn.addEventListener('click', () => {
    const randomSentence = getRandomSentence();
    displaySentence(randomSentence);
    studyStats.todayCount++;
    updateStudyStats();
    saveStudyStats();
});

shareBtn.addEventListener('click', shareSentence);

// Initialize the app
function init() {
    displaySentence(getRandomSentence());
    updateDateInfo();
    loadStudyStats();
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init); 