
    (function() {
        const gameArea = document.getElementById('gameArea');
    const navBtns = document.querySelectorAll('.nav-btn');

    function clearArea() {
        gameArea.innerHTML = '';
        }

    // ---------- GAME 1: REACTION TIME (tap when green) ----------
    function renderReaction() {
        clearArea();
    const container = document.createElement('div');
    container.className = 'game-container';

    const title = document.createElement('h2');
    title.textContent = '⚡ REACTION CHALLENGE';
    container.appendChild(title);

    const desc = document.createElement('div');
    desc.className = 'description';
    desc.textContent = 'Tap the box as fast as you can when it turns GREEN.';
    container.appendChild(desc);

    const box = document.createElement('div');
    box.className = 'reaction-box red';
    box.textContent = 'WAIT';
    container.appendChild(box);

    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'score';
    scoreDiv.textContent = 'Score: 0';
    container.appendChild(scoreDiv);

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = 'Press "Start" to begin';
    container.appendChild(messageDiv);

    const startBtn = document.createElement('button');
    startBtn.textContent = '▶ Start Game';
    container.appendChild(startBtn);

    gameArea.appendChild(container);

    // Game logic
    let score = 0;
    let timer = null;
    let greenTime = 0;
    let waitingForGreen = false;
    let gameActive = false;

    function setRed() {
        box.className = 'reaction-box red';
    box.textContent = 'WAIT';
            }
    function setGreen() {
        box.className = 'reaction-box green';
    box.textContent = 'TAP!';
    waitingForGreen = true;
    greenTime = Date.now();
            }

    function startGame() {
                if (timer) clearInterval(timer);
    score = 0;
    scoreDiv.textContent = 'Score: 0';
    messageDiv.textContent = 'Get ready...';
    gameActive = true;
    waitingForGreen = false;
    setRed();

                timer = setInterval(() => {
                    if (!gameActive) return;
    // random 1-3 seconds before green
    if (!waitingForGreen && Math.random() < 0.2) { // 20% chance each second to turn green
        setGreen();
                    }
                }, 1000);
            }

    function handleTap() {
                if (!gameActive) return;
    if (waitingForGreen) {
        // correct tap
        let rt = Date.now() - greenTime;
    score++;
    scoreDiv.textContent = `Score: ${score}`;
    messageDiv.textContent = `✅ Good! Reaction: ${rt}ms`;
    waitingForGreen = false;
    setRed();
                } else {
        // premature tap
        messageDiv.textContent = '❌ Too early! Wait for green.';
                }
            }

    box.addEventListener('click', handleTap);
            startBtn.addEventListener('click', () => {
                if (timer) clearInterval(timer);
    startGame();
            });

            // Cleanup
            container.cleanup = () => {
                if (timer) clearInterval(timer);
            };
        }

    // ---------- GAME 2: SPATIAL ROTATION (match the rotated shape) ----------
    function renderSpatial() {
        clearArea();
    const container = document.createElement('div');
    container.className = 'game-container';

    const title = document.createElement('h2');
    title.textContent = '🧊 SPATIAL ROTATION';
    container.appendChild(title);

    const desc = document.createElement('div');
    desc.className = 'description';
    desc.textContent = 'Which option is the same shape but rotated?';
    container.appendChild(desc);

    const targetDiv = document.createElement('div');
    targetDiv.className = 'target-shape';
    container.appendChild(targetDiv);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    container.appendChild(optionsDiv);

    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'score';
    scoreDiv.textContent = 'Score: 0';
    container.appendChild(scoreDiv);

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = 'Click on the matching rotation';
    container.appendChild(messageDiv);

    const newBtn = document.createElement('button');
    newBtn.textContent = '🔄 New Shape';
    container.appendChild(newBtn);

    gameArea.appendChild(container);

    let score = 0;
    let correctRotation = 0; // 0,1,2,3 representing 0°,90°,180°,270°

    function getRandomRotation() {
                return Math.floor(Math.random() * 4);
            }

    function setTarget(rot) {
        targetDiv.className = 'target-shape';
    if (rot === 1) targetDiv.style.transform = 'rotate(90deg)';
    else if (rot === 2) targetDiv.style.transform = 'rotate(180deg)';
    else if (rot === 3) targetDiv.style.transform = 'rotate(270deg)';
    else targetDiv.style.transform = 'rotate(0deg)';
            }

    function generateOptions() {
        optionsDiv.innerHTML = '';
                const rotations = [0,1,2,3].sort(() => Math.random() - 0.5); // shuffle
                rotations.forEach(rot => {
                    const opt = document.createElement('div');
    opt.className = 'option-shape';
    if (rot === 1) opt.classList.add('rotated90');
    else if (rot === 2) opt.classList.add('rotated180');
    else if (rot === 3) opt.classList.add('rotated270');
    opt.dataset.rot = rot;
                    opt.addEventListener('click', () => {
                        const selectedRot = parseInt(opt.dataset.rot);
    if (selectedRot === correctRotation) {
        score++;
    scoreDiv.textContent = `Score: ${score}`;
    messageDiv.textContent = '✅ Correct!';
    newChallenge();
                        } else {
        messageDiv.textContent = '❌ Wrong rotation. Try again.';
                        }
                    });
    optionsDiv.appendChild(opt);
                });
            }

    function newChallenge() {
        correctRotation = getRandomRotation();
    setTarget(correctRotation);
    generateOptions();
            }

    newBtn.addEventListener('click', newChallenge);
    newChallenge(); // initial
        }

    // ---------- GAME 3: VERBAL ANALOGY ----------
    function renderVerbal() {
        clearArea();
    const container = document.createElement('div');
    container.className = 'game-container';

    const title = document.createElement('h2');
    title.textContent = '📚 VERBAL ANALOGY';
    container.appendChild(title);

    const desc = document.createElement('div');
    desc.className = 'description';
    desc.textContent = 'Complete the analogy:';
    container.appendChild(desc);

    const analogyDiv = document.createElement('div');
    analogyDiv.className = 'analogy';
    analogyDiv.id = 'analogyText';
    container.appendChild(analogyDiv);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'word-options';
    optionsDiv.id = 'analogyOptions';
    container.appendChild(optionsDiv);

    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'score';
    scoreDiv.textContent = 'Score: 0';
    container.appendChild(scoreDiv);

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = 'Choose the correct word';
    container.appendChild(messageDiv);

    const newBtn = document.createElement('button');
    newBtn.textContent = '🔄 New Analogy';
    container.appendChild(newBtn);

    gameArea.appendChild(container);

    const analogies = [
    {stem: 'Hot is to Cold as Light is to ?', options: ['Bright', 'Dark', 'Day', 'Lamp'], correct: 'Dark' },
    {stem: 'Puppy is to Dog as Kitten is to ?', options: ['Cat', 'Kitty', 'Feline', 'Animal'], correct: 'Cat' },
    {stem: 'Hand is to Glove as Foot is to ?', options: ['Shoe', 'Sock', 'Toe', 'Walk'], correct: 'Shoe' },
    {stem: 'Bird is to Sky as Fish is to ?', options: ['Water', 'Sea', 'River', 'Ocean'], correct: 'Water' },
    {stem: 'Doctor is to Hospital as Teacher is to ?', options: ['School', 'Classroom', 'Student', 'Education'], correct: 'School' },
    {stem: 'Tree is to Forest as Star is to ?', options: ['Sky', 'Galaxy', 'Night', 'Constellation'], correct: 'Galaxy' },
    ];

    let current = 0;
    let score = 0;

    function loadAnalogy() {
        current = Math.floor(Math.random() * analogies.length);
    const a = analogies[current];
    analogyDiv.textContent = a.stem;
    optionsDiv.innerHTML = '';
                a.options.sort(() => Math.random() - 0.5).forEach(opt => {
                    const btn = document.createElement('div');
    btn.className = 'word-btn';
    btn.textContent = opt;
                    btn.addEventListener('click', () => {
                        if (opt === a.correct) {
        score++;
    scoreDiv.textContent = `Score: ${score}`;
    messageDiv.textContent = '✅ Correct!';
    loadAnalogy();
                        } else {
        messageDiv.textContent = '❌ Not that one.';
                        }
                    });
    optionsDiv.appendChild(btn);
                });
            }

    newBtn.addEventListener('click', loadAnalogy);
    loadAnalogy();
        }

    // ---------- GAME 4: MENTAL ARITHMETIC ----------
    function renderMath() {
        clearArea();
    const container = document.createElement('div');
    container.className = 'game-container';

    const title = document.createElement('h2');
    title.textContent = '🧮 MENTAL ARITHMETIC';
    container.appendChild(title);

    const desc = document.createElement('div');
    desc.className = 'description';
    desc.textContent = 'Solve the equation quickly';
    container.appendChild(desc);

    const arithDiv = document.createElement('div');
    arithDiv.className = 'arithmetic';
    arithDiv.id = 'mathQuestion';
    container.appendChild(arithDiv);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'num-options';
    optionsDiv.id = 'mathOptions';
    container.appendChild(optionsDiv);

    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'score';
    scoreDiv.textContent = 'Score: 0';
    container.appendChild(scoreDiv);

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = 'Click the correct answer';
    container.appendChild(messageDiv);

    const newBtn = document.createElement('button');
    newBtn.textContent = '🔄 New Equation';
    container.appendChild(newBtn);

    gameArea.appendChild(container);

    let score = 0;
    let correctAnswer = 0;

    function generateQuestion() {
                const type = Math.floor(Math.random() * 3);
    let a, b, question, answer;
    if (type === 0) { // addition
        a = Math.floor(Math.random() * 20) + 1;
    b = Math.floor(Math.random() * 20) + 1;
    question = `${a} + ${b}`;
    answer = a + b;
                } else if (type === 1) { // subtraction
        a = Math.floor(Math.random() * 30) + 10;
    b = Math.floor(Math.random() * a);
    question = `${a} - ${b}`;
    answer = a - b;
                } else { // multiplication (small)
        a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    question = `${a} × ${b}`;
    answer = a * b;
                }
    return {question, answer};
            }

    function loadQuestion() {
                const q = generateQuestion();
    correctAnswer = q.answer;
    arithDiv.textContent = q.question + ' = ?';
    // generate 4 options, one correct, three random
    let options = [correctAnswer];
    while (options.length < 4) {
        let r = correctAnswer + Math.floor(Math.random() * 10) - 5;
                    if (r !== correctAnswer && !options.includes(r) && r > 0) options.push(r);
                }
                options.sort(() => Math.random() - 0.5);
    optionsDiv.innerHTML = '';
                options.forEach(num => {
                    const btn = document.createElement('div');
    btn.className = 'num-btn';
    btn.textContent = num;
                    btn.addEventListener('click', () => {
                        if (num === correctAnswer) {
        score++;
    scoreDiv.textContent = `Score: ${score}`;
    messageDiv.textContent = '✅ Correct!';
    loadQuestion();
                        } else {
        messageDiv.textContent = '❌ Wrong.';
                        }
                    });
    optionsDiv.appendChild(btn);
                });
            }

    newBtn.addEventListener('click', loadQuestion);
    loadQuestion();
        }

    // ---------- GAME 5: STROOP TEST ----------
    function renderStroop() {
        clearArea();
    const container = document.createElement('div');
    container.className = 'game-container';

    const title = document.createElement('h2');
    title.textContent = '🎨 STROOP TEST';
    container.appendChild(title);

    const desc = document.createElement('div');
    desc.className = 'description';
    desc.textContent = 'Name the COLOR of the word, not the word itself.';
    container.appendChild(desc);

    const wordDiv = document.createElement('div');
    wordDiv.className = 'stroop-word';
    wordDiv.id = 'stroopWord';
    container.appendChild(wordDiv);

    const colorBtns = document.createElement('div');
    colorBtns.className = 'color-buttons';
    colorBtns.innerHTML = `
    <button class="color-btn red" data-color="red">RED</button>
    <button class="color-btn green" data-color="green">GREEN</button>
    <button class="color-btn blue" data-color="blue">BLUE</button>
    <button class="color-btn yellow" data-color="yellow">YELLOW</button>
    `;
    container.appendChild(colorBtns);

    const scoreDiv = document.createElement('div');
    scoreDiv.className = 'score';
    scoreDiv.textContent = 'Score: 0';
    container.appendChild(scoreDiv);

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.textContent = 'Click the color button';
    container.appendChild(messageDiv);

    const newBtn = document.createElement('button');
    newBtn.textContent = '🔄 New Word';
    container.appendChild(newBtn);

    gameArea.appendChild(container);

    const colors = ['red', 'green', 'blue', 'yellow'];
    let score = 0;
    let currentColor = '';

    function randomColor() {
                return colors[Math.floor(Math.random() * colors.length)];
            }

    function newTrial() {
                const wordColor = randomColor(); // the word text
    const inkColor = randomColor(); // the color to display
    wordDiv.textContent = wordColor.toUpperCase();
    wordDiv.style.color = inkColor;
    currentColor = inkColor;
            }

    function handleColorClick(e) {
                const selected = e.target.dataset.color;
    if (selected === currentColor) {
        score++;
    scoreDiv.textContent = `Score: ${score}`;
    messageDiv.textContent = '✅ Correct!';
    newTrial();
                } else {
        messageDiv.textContent = `❌ Wrong. It was ${currentColor}.`;
                }
            }

            document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', handleColorClick);
            });

    newBtn.addEventListener('click', newTrial);
    newTrial();
        }

    // ---------- NAVIGATION ----------
    const games = {
        reaction: renderReaction,
    spatial: renderSpatial,
    verbal: renderVerbal,
    math: renderMath,
    stroop: renderStroop
        };

    function setActiveGame(gameId) {
        navBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.game === gameId);
        });
    games[gameId]();
        }

        navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveGame(btn.dataset.game);
        });
        });

    // Start with reaction game
    setActiveGame('reaction');
    })();
