const API_URL = 'http://localhost:3000/api';

let currentGift = null;

// Navigation functions
function showMainMenu() {
    hideAllSections();
    document.getElementById('mainMenu').style.display = 'block';
}

function showCreateSurvey() {
    hideAllSections();
    document.getElementById('createSurveySection').style.display = 'block';
    if (document.getElementById('questionsContainer').children.length === 0) {
        addQuestion();
    }
}

function showSurveyList() {
    hideAllSections();
    document.getElementById('surveyListSection').style.display = 'block';
    loadSurveys();
}

function showTakeSurvey(surveyId) {
    hideAllSections();
    document.getElementById('takeSurveySection').style.display = 'block';
    loadSurvey(surveyId);
}

function showGiftReveal(gift) {
    hideAllSections();
    currentGift = gift;
    document.getElementById('giftRevealSection').style.display = 'block';
    document.getElementById('giftBox').style.display = 'flex';
    document.getElementById('giftContent').style.display = 'none';
}

function hideAllSections() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.style.display = 'none');
}

// Survey creation
let questionCount = 0;

function addQuestion() {
    questionCount++;
    const container = document.getElementById('questionsContainer');

    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.id = `question-${questionCount}`;

    questionDiv.innerHTML = `
        <div class="question-header">
            <strong>Question ${questionCount}</strong>
            <button type="button" class="remove-btn" onclick="removeQuestion(${questionCount})">Remove</button>
        </div>
        <div class="form-group">
            <input type="text" id="q${questionCount}-text" placeholder="Enter your question" required>
        </div>
        <div class="form-group">
            <select id="q${questionCount}-type" onchange="handleQuestionTypeChange(${questionCount})">
                <option value="text">Text Answer</option>
                <option value="textarea">Long Text</option>
                <option value="radio">Multiple Choice (Single)</option>
                <option value="checkbox">Multiple Choice (Multiple)</option>
            </select>
        </div>
        <div id="q${questionCount}-options" class="form-group" style="display: none;">
            <label>Options (comma-separated)</label>
            <input type="text" id="q${questionCount}-options-input" placeholder="Option 1, Option 2, Option 3">
        </div>
    `;

    container.appendChild(questionDiv);
}

function removeQuestion(id) {
    const questionDiv = document.getElementById(`question-${id}`);
    if (questionDiv) {
        questionDiv.remove();
    }
}

function handleQuestionTypeChange(id) {
    const type = document.getElementById(`q${id}-type`).value;
    const optionsDiv = document.getElementById(`q${id}-options`);

    if (type === 'radio' || type === 'checkbox') {
        optionsDiv.style.display = 'block';
    } else {
        optionsDiv.style.display = 'none';
    }
}

document.getElementById('createSurveyForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('surveyTitle').value;
    const description = document.getElementById('surveyDescription').value;

    const questions = [];
    const questionDivs = document.querySelectorAll('.question-item');

    questionDivs.forEach((div, index) => {
        const id = div.id.split('-')[1];
        const text = document.getElementById(`q${id}-text`).value;
        const type = document.getElementById(`q${id}-type`).value;

        const question = {
            id: `q${index + 1}`,
            text,
            type,
            required: true
        };

        if (type === 'radio' || type === 'checkbox') {
            const optionsInput = document.getElementById(`q${id}-options-input`).value;
            question.options = optionsInput.split(',').map(opt => opt.trim()).filter(opt => opt);
        }

        questions.push(question);
    });

    try {
        const response = await fetch(`${API_URL}/surveys`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description, questions })
        });

        if (response.ok) {
            alert('Survey created successfully! 🎉');
            document.getElementById('createSurveyForm').reset();
            document.getElementById('questionsContainer').innerHTML = '';
            questionCount = 0;
            showMainMenu();
        } else {
            alert('Failed to create survey. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error creating survey. Please check your connection.');
    }
});

// Load and display surveys
async function loadSurveys() {
    try {
        const response = await fetch(`${API_URL}/surveys`);
        const surveys = await response.json();

        const surveyList = document.getElementById('surveyList');

        if (surveys.length === 0) {
            surveyList.innerHTML = '<p style="text-align: center; color: var(--text-muted);">No surveys available yet. Create one to get started!</p>';
            return;
        }

        surveyList.innerHTML = surveys.map(survey => `
            <div class="survey-card" onclick="showTakeSurvey('${survey.id}')">
                <h3>${survey.title}</h3>
                <p>${survey.description}</p>
                <div class="survey-meta">
                    <span>📊 ${survey.responseCount || 0} responses</span>
                    <span>❓ ${survey.questions.length} questions</span>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading surveys:', error);
        document.getElementById('surveyList').innerHTML = '<p style="text-align: center; color: #ef4444;">Error loading surveys. Please try again.</p>';
    }
}

// Load and display single survey
async function loadSurvey(surveyId) {
    try {
        const response = await fetch(`${API_URL}/surveys/${surveyId}`);
        const survey = await response.json();

        const surveyContent = document.getElementById('surveyContent');

        surveyContent.innerHTML = `
            <div class="survey-form">
                <h2>${survey.title}</h2>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">${survey.description}</p>
                <form id="surveyResponseForm">
                    ${survey.questions.map(q => renderQuestion(q)).join('')}
                    <button type="submit" class="btn btn-primary">Submit & Get Your Gift! 🎁</button>
                </form>
            </div>
        `;

        document.getElementById('surveyResponseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            submitSurvey(surveyId, survey.questions);
        });
    } catch (error) {
        console.error('Error loading survey:', error);
        document.getElementById('surveyContent').innerHTML = '<p style="color: #ef4444;">Error loading survey. Please try again.</p>';
    }
}

function renderQuestion(question) {
    let inputHtml = '';

    switch (question.type) {
        case 'text':
            inputHtml = `<input type="text" name="${question.id}" required>`;
            break;
        case 'textarea':
            inputHtml = `<textarea name="${question.id}" required></textarea>`;
            break;
        case 'radio':
            inputHtml = `
                <div class="radio-group">
                    ${question.options.map((opt, idx) => `
                        <label class="radio-option">
                            <input type="radio" name="${question.id}" value="${opt}" ${idx === 0 ? 'required' : ''}>
                            <span>${opt}</span>
                        </label>
                    `).join('')}
                </div>
            `;
            break;
        case 'checkbox':
            inputHtml = `
                <div class="checkbox-group">
                    ${question.options.map(opt => `
                        <label class="checkbox-option">
                            <input type="checkbox" name="${question.id}" value="${opt}">
                            <span>${opt}</span>
                        </label>
                    `).join('')}
                </div>
            `;
            break;
    }

    return `
        <div class="survey-question">
            <label>${question.text}${question.required ? ' *' : ''}</label>
            ${inputHtml}
        </div>
    `;
}

// Submit survey and get gift
async function submitSurvey(surveyId, questions) {
    const formData = new FormData(document.getElementById('surveyResponseForm'));
    const responses = {};

    questions.forEach(question => {
        if (question.type === 'checkbox') {
            const values = formData.getAll(question.id);
            responses[question.id] = values;
        } else {
            responses[question.id] = formData.get(question.id);
        }
    });

    try {
        const response = await fetch(`${API_URL}/surveys/${surveyId}/respond`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ responses })
        });

        const data = await response.json();

        if (response.ok) {
            showGiftReveal(data.gift);
        } else {
            alert('Failed to submit survey. Please try again.');
        }
    } catch (error) {
        console.error('Error submitting survey:', error);
        alert('Error submitting survey. Please check your connection.');
    }
}

// Gift reveal logic
function revealGift() {
    if (!currentGift) return;

    document.getElementById('giftBox').style.display = 'none';
    const giftContent = document.getElementById('giftContent');
    giftContent.style.display = 'block';

    const { category, gift } = currentGift;

    let giftHtml = '';

    switch (category) {
        case 'meme':
            giftHtml = `
                <div class="gift-title">${gift.title}</div>
                <div class="gift-body">${gift.image}</div>
                <div class="gift-description">${gift.description}</div>
            `;
            break;

        case 'badge':
            giftHtml = `
                <div class="badge-display">
                    <span class="badge-icon">${gift.icon}</span>
                    <div class="rarity rarity-${gift.rarity.toLowerCase()}">${gift.rarity}</div>
                    <div class="gift-title">${gift.title}</div>
                    <div class="gift-description">${gift.description}</div>
                </div>
            `;
            break;

        case 'certificate':
            giftHtml = `
                <div class="certificate">
                    <div class="gift-title">${gift.title}</div>
                    <div class="certificate-seal">${gift.seal}</div>
                    <div class="gift-body">${gift.text}</div>
                    <div class="certificate-footer">${gift.footer}</div>
                </div>
            `;
            break;

        case 'compliment':
            giftHtml = `
                <div class="gift-title">A Special Compliment Just for You</div>
                <div class="gift-body">✨ ${gift} ✨</div>
            `;
            break;

        case 'virtual_pet':
            giftHtml = `
                <div class="virtual-pet">
                    <div class="gift-title">Meet Your New Virtual Pet!</div>
                    <div class="pet-emoji">${gift.emoji}</div>
                    <div class="gift-body">${gift.name}</div>
                    <div class="pet-personality">${gift.personality}</div>
                </div>
            `;
            break;

        case 'retro_graphic':
            giftHtml = `
                <div class="gift-title">${gift.type}</div>
                <div class="gift-body">${gift.graphic}</div>
                <div class="gift-description">${gift.tagline}</div>
            `;
            break;

        case 'wisdom':
            giftHtml = `
                <div class="gift-title">Ancient Internet Wisdom</div>
                <div class="gift-body">📜 "${gift}" 📜</div>
            `;
            break;

        case 'achievement':
            giftHtml = `
                <div class="achievement">
                    <div class="achievement-title">${gift.title}</div>
                    <div class="achievement-points">${gift.points} Points</div>
                    <div class="gift-description">${gift.description}</div>
                    <div class="achievement-bonus">Bonus: ${gift.bonus}</div>
                </div>
            `;
            break;
    }

    giftContent.innerHTML = giftHtml;
}

// Initialize
showMainMenu();
