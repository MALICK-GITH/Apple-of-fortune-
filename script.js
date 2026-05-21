const icons = document.querySelectorAll('.icon');
const resultElement = document.getElementById('result');
const launchButton = document.getElementById('launchBtn');
const resetButton = document.getElementById('resetBtn');
const statusLine = document.querySelector('.status-line');

const messages = [
    '🔥 JACKPOT',
    '💰 GAIN PROCHE',
    '⚡ CHANCE MOYENNE',
    '🎯 BON MOMENT',
    '🚀 CHANCE EXTRÊME',
    '✨ DESTIN FAVORABLE',
    '🍀 PETIT BONHEUR',
    '🌟 COUP DE CHANCE',
    '🎉 VIBRATION POSITIVE',
    '🔮 PRÉVISION FORTUNE'
];

function updateResult(text) {
    resultElement.textContent = text;
    resultElement.classList.remove('reveal');
    void resultElement.offsetWidth;
    resultElement.classList.add('reveal');
}

function updateStatus(text) {
    if (statusLine) {
        statusLine.textContent = text;
    }
}

function clearActiveIcon() {
    icons.forEach(icon => icon.classList.remove('active'));
}

function getRandomIndex(max) {
    return Math.floor(Math.random() * max);
}

function createSparkle(x, y, tx, ty) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty('--tx', `${tx}px`);
    sparkle.style.setProperty('--ty', `${ty}px`);
    document.body.appendChild(sparkle);
    sparkle.addEventListener('animationend', () => sparkle.remove());
}

function burstSparkles() {
    if (!launchButton) return;
    const rect = launchButton.getBoundingClientRect();
    for (let i = 0; i < 8; i += 1) {
        const tx = (Math.random() - 0.5) * 140;
        const ty = -Math.random() * 120 - 30;
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        createSparkle(x, y, tx, ty);
    }
}

function resetPrediction() {
    clearActiveIcon();
    updateResult('En attente...');
    updateStatus('Prêt à révéler votre résultat...');
    if (launchButton) {
        launchButton.disabled = false;
    }
}

function startPrediction() {
    if (!launchButton || launchButton.disabled) {
        return;
    }

    launchButton.disabled = true;
    updateStatus('Analyse en cours...');
    updateResult('Préparation en cours...');
    clearActiveIcon();
    burstSparkles();

    let count = 0;
    const rounds = 18;
    const intervalSpeed = 90;

    const animation = setInterval(() => {
        clearActiveIcon();
        const randomIndex = getRandomIndex(icons.length);
        icons[randomIndex].classList.add('active');
        count += 1;

        if (count > rounds) {
            clearInterval(animation);
            clearActiveIcon();
            const finalIndex = getRandomIndex(icons.length);
            const finalMessage = messages[getRandomIndex(messages.length)];
            icons[finalIndex].classList.add('active');
            updateResult(`Case ${finalIndex + 1} sélectionnée • ${finalMessage}`);
            updateStatus('Résultat prêt. Félicitations !');
            launchButton.disabled = false;
            burstSparkles();
        }
    }, intervalSpeed);
}

window.addEventListener('DOMContentLoaded', () => {
    if (launchButton) {
        launchButton.addEventListener('click', startPrediction);
    }
    if (resetButton) {
        resetButton.addEventListener('click', resetPrediction);
    }
    updateStatus('Appuyez sur LANCER pour découvrir votre destin.');
});
