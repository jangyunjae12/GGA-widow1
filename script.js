// 게임 상태 관리
let gameState = {
    examinedItems: new Set(),
    hints: [],
    currentPuzzle: 1,
    correctAnswer: '2691'
};

// 타이머 관련 변수
let gameTimers = {
    main: null,
    system: null,
    agent: null
};

let gameStartTimes = {
    main: null,
    system: null,
    agent: null
};

// 타이머 시작 함수
function startTimer(timerType) {
    const timerElement = document.getElementById(timerType === 'main' ? 'timer' : 
                                                timerType === 'system' ? 'systemTimer' : 'agentTimer');
    
    if (!timerElement) return;
    
    gameStartTimes[timerType] = Date.now();
    
    gameTimers[timerType] = setInterval(() => {
        const elapsed = Date.now() - gameStartTimes[timerType];
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// 타이머 정지 함수
function stopTimer(timerType) {
    if (gameTimers[timerType]) {
        clearInterval(gameTimers[timerType]);
        gameTimers[timerType] = null;
    }
}

// 모든 타이머 정지 함수
function stopAllTimers() {
    Object.keys(gameTimers).forEach(timerType => {
        stopTimer(timerType);
    });
}

// 아이템 조사 함수
function examineItem(itemId) {
    const item = document.getElementById(itemId);
    const hintList = document.getElementById('hintList');
    
    // 아이템을 조사했다고 표시
    item.classList.add('examined');
    gameState.examinedItems.add(itemId);
    
    // 힌트는 제공하지 않음 - 단순히 조사했다는 표시만
    
    // 메시지 표시
    showMessage(`"${item.textContent}"을(를) 조사했습니다!`, 'info');
}

// 답 확인 함수
function checkAnswer() {
    const answerInput = document.getElementById('answerInput');
    const userAnswer = answerInput.value.trim();
    const messageDiv = document.getElementById('message');
    
    if (userAnswer === '') {
        showMessage('답을 입력해주세요!', 'error');
        return;
    }
    
    if (userAnswer === gameState.correctAnswer) {
        showMessage('🎉 정답입니다! 축하합니다!', 'success');
        setTimeout(() => {
            showNextPuzzle();
        }, 2000);
    } else {
        showMessage('❌ 틀렸습니다! 다시 시도해보세요.', 'error');
        answerInput.value = '';
        answerInput.focus();
        
        // 틀린 답에 대한 메시지
        setTimeout(() => {
            showMessage('💡 다시 생각해보세요!', 'info');
        }, 1500);
    }
}

// 메시지 표시 함수
function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    
    // 메시지 애니메이션
    messageDiv.style.opacity = '0';
    setTimeout(() => {
        messageDiv.style.opacity = '1';
    }, 100);
}

// 다음 퍼즐 표시 함수
function showNextPuzzle() {
    const currentRoom = document.querySelector('.room');
    const nextPuzzle = document.getElementById('nextPuzzle');
    
    // 메인 타이머 정지
    stopTimer('main');
    
    // 현재 방 숨기기
    currentRoom.style.display = 'none';
    
    // 다음 퍼즐 표시
    nextPuzzle.style.display = 'block';
    nextPuzzle.style.animation = 'fadeIn 0.8s ease-out';
    
    // 시스템 타이머 시작
    setTimeout(() => {
        startTimer('system');
    }, 1000);
    
    // 페이지 스크롤을 맨 위로
    window.scrollTo(0, 0);
}

// 시스템 코드 확인 함수
function checkSystemCode() {
    const systemCodeInput = document.getElementById('systemCodeInput');
    const userCode = systemCodeInput.value.trim();
    const systemMessage = document.getElementById('systemMessage');
    
    if (userCode === '') {
        showSystemMessage('시스템 코드를 입력해주세요!', 'error');
        return;
    }
    
    if (userCode === '9251') {
        showSystemMessage('✅ 시스템 코드 인증 성공! UNIT 7 정상화 완료', 'success');
        setTimeout(() => {
            showAgentXPuzzle();
        }, 2000);
    } else {
        showSystemMessage('❌ 잘못된 시스템 코드입니다. 다시 확인해주세요.', 'error');
        systemCodeInput.value = '';
        systemCodeInput.focus();
    }
}

// 시스템 메시지 표시 함수
function showSystemMessage(message, type) {
    const systemMessage = document.getElementById('systemMessage');
    systemMessage.textContent = message;
    systemMessage.className = `system-message ${type}`;
    
    // 메시지 애니메이션
    systemMessage.style.opacity = '0';
    setTimeout(() => {
        systemMessage.style.opacity = '1';
    }, 100);
}

// 에이전트 X 퍼즐 표시 함수
function showAgentXPuzzle() {
    const nextPuzzle = document.getElementById('nextPuzzle');
    const agentXPuzzle = document.getElementById('agentXPuzzle');
    
    // 시스템 타이머 정지
    stopTimer('system');
    
    // 시스템 로그 숨기기
    nextPuzzle.style.display = 'none';
    
    // 에이전트 X 퍼즐 표시
    agentXPuzzle.style.display = 'block';
    agentXPuzzle.style.animation = 'fadeIn 0.8s ease-out';
    
    // 에이전트 타이머 시작
    setTimeout(() => {
        startTimer('agent');
    }, 1000);
    
    // 페이지 스크롤을 맨 위로
    window.scrollTo(0, 0);
}

// 에이전트 코드 확인 함수
function checkAgentCode() {
    const agentCodeInput = document.getElementById('agentCodeInput');
    const userCode = agentCodeInput.value.trim();
    const agentMessage = document.getElementById('agentMessage');
    
    if (userCode === '') {
        showAgentMessage('비밀 코드를 입력해주세요!', 'error');
        return;
    }
    
    if (userCode === '1720') {
        showAgentMessage('🎉 정답입니다! 에이전트 X의 비상 연락 시스템이 가동되었습니다!', 'success');
        setTimeout(() => {
            showFinalMessage();
        }, 2000);
    } else {
        showAgentMessage('❌ 틀렸습니다! 에이전트 X의 활동 기록을 다시 분석해보세요.', 'error');
        agentCodeInput.value = '';
        agentCodeInput.focus();
    }
}

// 에이전트 메시지 표시 함수
function showAgentMessage(message, type) {
    const agentMessage = document.getElementById('agentMessage');
    agentMessage.textContent = message;
    agentMessage.className = `agent-message ${type}`;
    
    // 메시지 애니메이션
    agentMessage.style.opacity = '0';
    setTimeout(() => {
        agentMessage.style.opacity = '1';
    }, 100);
}

// 최종 메시지 표시
function showFinalMessage() {
    // 에이전트 타이머 정지
    stopTimer('agent');
    
    const agentXPuzzle = document.getElementById('agentXPuzzle');
    const finalMessage = document.createElement('div');
    finalMessage.className = 'agent-message success';
    finalMessage.innerHTML = `
        🎉 축하합니다!<br>
        에이전트 X의 비밀을 모두 해결했습니다!<br>
        방탈출 게임을 완료하셨습니다!
    `;
    
    const puzzleContent = agentXPuzzle.querySelector('.puzzle-content');
    puzzleContent.appendChild(finalMessage);
    
    // 초기화 버튼 추가
    setTimeout(() => {
        const resetButton = document.createElement('div');
        resetButton.className = 'reset-button-container';
        resetButton.innerHTML = `
            <button onclick="resetGame()" class="reset-button">🔄 게임 다시 시작</button>
        `;
        puzzleContent.appendChild(resetButton);
    }, 2000);
    
    // 스크롤을 맨 아래로
    window.scrollTo(0, document.body.scrollHeight);
}

// 엔터키로 답 제출
document.addEventListener('DOMContentLoaded', function() {
    const answerInput = document.getElementById('answerInput');
    
    answerInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    
    // 시스템 코드 입력 필드 이벤트 리스너
    const systemCodeInput = document.getElementById('systemCodeInput');
    if (systemCodeInput) {
        systemCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkSystemCode();
            }
        });
    }
    
    // 에이전트 코드 입력 필드 이벤트 리스너
    const agentCodeInput = document.getElementById('agentCodeInput');
    if (agentCodeInput) {
        agentCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkAgentCode();
            }
        });
    }
    
    // 입력 필드에 포커스
    answerInput.focus();
    
    // 메인 타이머 시작
    startTimer('main');
    
    // 게임 시작 메시지
    setTimeout(() => {
        showMessage('🔍 주변을 둘러보세요!', 'info');
    }, 1000);
});

// 아이템 호버 효과를 위한 추가 기능
document.addEventListener('DOMContentLoaded', function() {
    const items = document.querySelectorAll('.item');
    
    items.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('examined')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
});

// 게임 리셋 함수
function resetGame() {
    // 모든 타이머 정지
    stopAllTimers();
    
    // 게임 상태 리셋
    gameState.examinedItems.clear();
    gameState.hints = [];
    gameState.currentPuzzle = 1;
    
    // UI 리셋
    document.querySelectorAll('.item').forEach(item => {
        item.classList.remove('examined');
    });
    
    document.getElementById('hintList').innerHTML = '<li>주변을 둘러보세요...</li>';
    document.getElementById('answerInput').value = '';
    document.getElementById('message').textContent = '';
    document.getElementById('message').className = 'message';
    
    // 시스템 로그 입력 필드 리셋
    const systemCodeInput = document.getElementById('systemCodeInput');
    if (systemCodeInput) {
        systemCodeInput.value = '';
    }
    const systemMessage = document.getElementById('systemMessage');
    if (systemMessage) {
        systemMessage.textContent = '';
        systemMessage.className = 'system-message';
    }
    
    // 에이전트 X 입력 필드 리셋
    const agentCodeInput = document.getElementById('agentCodeInput');
    if (agentCodeInput) {
        agentCodeInput.value = '';
    }
    const agentMessage = document.getElementById('agentMessage');
    if (agentMessage) {
        agentMessage.textContent = '';
        agentMessage.className = 'agent-message';
    }
    
    // 모든 화면 숨기기
    document.querySelector('.room').style.display = 'block';
    document.getElementById('nextPuzzle').style.display = 'none';
    document.getElementById('agentXPuzzle').style.display = 'none';
    
    // 초기화 버튼 제거
    const resetButtonContainer = document.querySelector('.reset-button-container');
    if (resetButtonContainer) {
        resetButtonContainer.remove();
    }
    
    // 최종 메시지 제거
    const finalMessage = document.querySelector('.agent-message.success');
    if (finalMessage && finalMessage.innerHTML.includes('축하합니다')) {
        finalMessage.remove();
    }
    
    // 첫 번째 화면으로 스크롤
    window.scrollTo(0, 0);
    
    // 메인 타이머 다시 시작
    setTimeout(() => {
        startTimer('main');
    }, 500);
    
    // 게임 시작 메시지
    setTimeout(() => {
        showMessage('🔄 게임이 다시 시작되었습니다!', 'info');
    }, 1000);
}
