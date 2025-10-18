console.log('Advanced simple version loaded');

// Backup words
const backupWords = ['dom', 'kot', 'pies', 'auto', 'drzewo', 'kwiat', 'woda', 'ogień', 'ziemia', 'powietrze',
    'książka', 'komputer', 'telefon', 'muzyka', 'film', 'jedzenie', 'rodzina', 'przyjaźń', 'miłość', 'szczęście'];

let wordsFromFile = [];
let isFileLoaded = false;
let isIntroVisible = true;

// Load words from file
async function loadWords() {
    try {
        console.log('Loading words from Pan_tadeusz.txt...');
        const response = await fetch('Pan_tadeusz.txt');
        
        if (!response.ok) {
            throw new Error('Cannot load file');
        }
        
        const text = await response.text();
        console.log('File loaded, length:', text.length);
        
        const allWords = text
            .toLowerCase()
            .replace(/[0-9]/g, '')
            .split(/[\s\n\r\t\-\—\–\(\)\[\]\{\}\"\"„"\'\'\`\,\.\!\?\;\:\…]+/)
            .filter(word => {
                if (!word || word.length < 3 || word.length > 15) return false;
                if (!/^[a-ząćęłńóśźżAZĄĆĘŁŃÓŚŹŻ]+$/.test(word)) return false;
                const skipWords = ['i', 'w', 'z', 'na', 'do', 'ze', 'od', 'po', 'za', 'czy', 'lub', 'ale', 'jak', 'tak', 'już', 'nie', 'się', 'gdy', 'tym', 'tej', 'ten', 'tym', 'bez'];
                if (skipWords.includes(word)) return false;
                return true;
            });
        
        wordsFromFile = [...new Set(allWords)];
        isFileLoaded = true;
        
        console.log(`✅ Loaded ${wordsFromFile.length} unique words from Pan Tadeusz!`);
        
    } catch (error) {
        console.error('❌ Error loading file:', error);
        wordsFromFile = backupWords;
        isFileLoaded = false;
    }
}

// Get current word list  
function getCurrentWords() {
    return isFileLoaded && wordsFromFile.length > 0 ? wordsFromFile : backupWords;
}

// Get 2 random words
function getRandomWords() {
    const currentWords = getCurrentWords();
    const shuffled = [...currentWords].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 2);
}

// Adjust font size
function adjustFontSize(element, word) {
    const length = word.length;
    let size;
    
    if (window.innerWidth < 768) {
        // Mobile - mniejsze czcionki dla 2 słów
        if (length <= 3) size = '25vw';
        else if (length <= 4) size = '22vw';
        else if (length <= 5) size = '19vw';
        else if (length <= 6) size = '17vw';
        else if (length <= 7) size = '15vw';
        else if (length <= 8) size = '13vw';
        else if (length <= 9) size = '12vw';
        else if (length <= 10) size = '11vw';
        else if (length <= 12) size = '10vw';
        else size = '9vw';
    } else {
        // Desktop - większe czcionki dla 2 słów
        if (length <= 3) size = '12vw';
        else if (length <= 4) size = '10vw';
        else if (length <= 5) size = '9vw';
        else if (length <= 6) size = '8vw';
        else if (length <= 8) size = '7vw';
        else if (length <= 10) size = '6vw';
        else if (length <= 12) size = '5vw';
        else size = '4vw';
    }
    
    element.style.fontSize = size;
    console.log(`Word: ${word} (${length} chars) -> ${size}`);
}

// Show two words
function showTwoWords() {
    console.log('Showing two words');
    
    const intro = document.getElementById('intro');
    const twoSections = document.getElementById('twoSections');
    
    if (!intro || !twoSections) {
        console.error('Elements not found!');
        return;
    }
    
    // Hide intro
    intro.style.display = 'none';
    
    // Show sections
    twoSections.style.display = 'grid';
    
    // Initialize colors - section 1 black, section 2 white
    const section1 = document.querySelector(`#twoSections .word-section:nth-child(1)`);
    const section2 = document.querySelector(`#twoSections .word-section:nth-child(2)`);
    
    if (section1) {
        section1.classList.remove('white-bg');
        section1.classList.add('black-bg');
    }
    
    if (section2) {
        section2.classList.remove('black-bg');
        section2.classList.add('white-bg');
    }
    
    // Get random words
    const randomWords = getRandomWords();
    
    for (let i = 0; i < 2; i++) {
        const wordElement = document.getElementById(`word${i + 1}`);
        const word = randomWords[i];
        
        if (wordElement) {
            wordElement.textContent = word.toUpperCase();
            adjustFontSize(wordElement, word);
        }
    }
    
    isIntroVisible = false;
    console.log('Two words displayed:', randomWords);
}

// Change both words and toggle colors of both sections
function changeBothWords() {
    console.log('Changing both words and toggling colors');
    
    const currentWords = getCurrentWords();
    const randomWords = getRandomWords(); // Get 2 new random words
    
    // Update words
    for (let i = 0; i < 2; i++) {
        const wordElement = document.getElementById(`word${i + 1}`);
        const word = randomWords[i];
        
        if (wordElement) {
            wordElement.textContent = word.toUpperCase();
            adjustFontSize(wordElement, word);
        }
    }
    
    // Toggle colors of both sections
    const section1 = document.querySelector(`#twoSections .word-section:nth-child(1)`);
    const section2 = document.querySelector(`#twoSections .word-section:nth-child(2)`);
    
    if (section1 && section2) {
        // Toggle section 1
        if (section1.classList.contains('black-bg')) {
            section1.classList.remove('black-bg');
            section1.classList.add('white-bg');
        } else {
            section1.classList.remove('white-bg');
            section1.classList.add('black-bg');
        }
        
        // Toggle section 2 (opposite to section 1)
        if (section2.classList.contains('black-bg')) {
            section2.classList.remove('black-bg');
            section2.classList.add('white-bg');
        } else {
            section2.classList.remove('white-bg');
            section2.classList.add('black-bg');
        }
        
        console.log('Both sections colors toggled, new words:', randomWords);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    // Load words
    loadWords();
    
    // Click handler for intro
    document.getElementById('intro').addEventListener('click', function(e) {
        console.log('Intro clicked!');
        if (isIntroVisible) {
            showTwoWords();
        }
    });
    
    // Click handlers for individual sections
    for (let i = 1; i <= 2; i++) {
        const section = document.querySelector(`#twoSections .word-section:nth-child(${i})`);
        if (section) {
            section.addEventListener('click', function(e) {
                e.stopPropagation();
                console.log(`Section ${i} clicked!`);
                if (!isIntroVisible) {
                    changeBothWords(); // Always change both words and toggle colors
                }
            });
        }
    }
    
    console.log('Event listeners added');
});

// Resize handler
window.addEventListener('resize', function() {
    if (!isIntroVisible) {
        for (let i = 1; i <= 2; i++) {
            const wordElement = document.getElementById(`word${i}`);
            if (wordElement && wordElement.textContent) {
                adjustFontSize(wordElement, wordElement.textContent);
            }
        }
    }
});

console.log('Advanced script ready');