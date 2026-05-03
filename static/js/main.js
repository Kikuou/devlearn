// ===== 用語ポップアップ =====
const termPopup = document.getElementById('term-popup');
const termPopupOverlay = document.getElementById('term-popup-overlay');
const termPopupClose = document.getElementById('term-popup-close');

termPopupClose?.addEventListener('click', closeTerm);
termPopupOverlay?.addEventListener('click', closeTerm);

async function showTerm(termId) {
  try {
    const res = await fetch(`/api/terms/${termId}`);
    if (!res.ok) throw new Error('Not found');
    const term = await res.json();

    const content = `
      <div class="term-popup-body">
        <span class="term-category-badge">${term.category}</span>
        <h2 class="term-popup-title">${term.term}</h2>
        <div class="term-popup-desc">
          <strong>説明:</strong> ${term.context_description}
        </div>
        <div class="term-popup-usage">
          <strong>Claude Codeでの使い方:</strong> ${term.prompt_usage}
        </div>
        <a href="/terms/${termId}" class="btn btn-outline btn-sm" style="margin-top: 12px;">詳細を見る &rarr;</a>
      </div>
    `;

    document.getElementById('term-popup-content').innerHTML = content;
    termPopup.classList.remove('hidden');
    termPopupOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const progress = JSON.parse(localStorage.getItem('devlearn_progress') || '{}');
    if (!progress.viewed_terms) progress.viewed_terms = [];
    if (!progress.viewed_terms.includes(termId)) {
      progress.viewed_terms.push(termId);
      localStorage.setItem('devlearn_progress', JSON.stringify(progress));
    }
  } catch (e) {
    console.error('Error loading term:', e);
  }
}

function closeTerm() {
  if (termPopup) termPopup.classList.add('hidden');
  if (termPopupOverlay) termPopupOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeTerm();
});


// ===== ターミナルシミュレーター =====

// 既知のコマンド（command not found を出さないリスト）
const KNOWN_COMMANDS = ['python', 'python3', 'pip', 'pip3', 'git', 'mkdir', 'cd', 'ls', 'node', 'npm', 'gunicorn', 'flask'];

function initTerminalSim(stepNum, data) {
  const input = document.getElementById(`terminal-input-${stepNum}`);
  const sim = document.getElementById(`terminal-sim-${stepNum}`);
  if (!input || !sim) return;

  let history = [];
  let historyIndex = -1;

  // localStorage から cleared 状態を復元
  const progress = JSON.parse(localStorage.getItem('devlearn_progress') || '{}');
  const cleared = ((progress.terminal_cleared || {})[typeof lessonId !== 'undefined' ? lessonId : -1] || []);
  if (cleared.includes(stepNum)) {
    markTerminalCleared(stepNum, false);
  }

  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = input.value.trim();
      if (!cmd) return;
      history.unshift(cmd);
      historyIndex = -1;
      input.value = '';
      executeCommand(stepNum, cmd, data);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        input.value = history[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = history[historyIndex];
      } else {
        historyIndex = -1;
        input.value = '';
      }
    }
  });
}

function executeCommand(stepNum, cmd, data) {
  const output = document.getElementById(`terminal-output-${stepNum}`);
  const body = document.getElementById(`terminal-body-${stepNum}`);
  const sim = document.getElementById(`terminal-sim-${stepNum}`);
  if (!output || !body || !sim) return;

  // 入力行を表示
  appendTerminalLine(output, `$ ${cmd}`, 'terminal-line-cmd');

  const expected = data.expected || [];
  const mistakes = data.mistakes || {};

  // 正解チェック
  const isCorrect = expected.some(function(e) {
    return cmd === e || cmd.startsWith(e + ' ');
  });

  if (isCorrect) {
    if (data.success_output) {
      data.success_output.split('\n').forEach(function(line) {
        appendTerminalLine(output, line, 'terminal-line-out');
      });
    }
    body.scrollTop = body.scrollHeight;
    showTerminalResult(sim, stepNum, 'success', data.success_message || '正解です！');
    markTerminalCleared(stepNum, true);

  } else if (mistakes[cmd]) {
    // 既知のミス
    const errorLine = getTerminalErrorLine(cmd);
    if (errorLine) appendTerminalLine(output, errorLine, 'terminal-line-err');
    body.scrollTop = body.scrollHeight;
    showTerminalResult(sim, stepNum, 'error', mistakes[cmd]);

  } else {
    // 不明なコマンド
    const errorLine = getTerminalErrorLine(cmd);
    appendTerminalLine(output, errorLine, 'terminal-line-err');
    body.scrollTop = body.scrollHeight;
    showTerminalResult(sim, stepNum, 'error',
      `「${cmd.split(' ')[0]}」は正しくありません。もう一度確認してみましょう。`);
  }
}

function appendTerminalLine(output, text, className) {
  const div = document.createElement('div');
  div.className = 'terminal-line ' + className;
  div.textContent = text;
  output.appendChild(div);
}

function getTerminalErrorLine(cmd) {
  const firstWord = cmd.split(' ')[0];
  if (!KNOWN_COMMANDS.includes(firstWord)) {
    return `zsh: command not found: ${firstWord}`;
  }
  return '';
}

function showTerminalResult(sim, stepNum, type, message) {
  // 既存の結果バナーを削除
  const existing = sim.querySelector('.terminal-result');
  if (existing) existing.remove();

  const result = document.createElement('div');
  result.className = `terminal-result terminal-result-${type}`;

  const icon = type === 'success' ? '✓' : '✕';
  result.innerHTML =
    `<span class="terminal-result-icon">${icon}</span>` +
    `<span class="terminal-result-msg">${escapeHtml(message)}</span>` +
    `<button class="terminal-retry-btn" onclick="resetTerminal(${stepNum})">もう一度試す</button>`;

  sim.appendChild(result);
}

function markTerminalCleared(stepNum, save) {
  const input = document.getElementById(`terminal-input-${stepNum}`);
  const stepEl = document.getElementById(`step-${stepNum}`);

  if (input) {
    input.disabled = true;
    input.placeholder = 'クリア済み ✓';
  }
  if (stepEl) stepEl.classList.add('step-cleared');

  if (save && typeof lessonId !== 'undefined') {
    const progress = JSON.parse(localStorage.getItem('devlearn_progress') || '{}');
    if (!progress.terminal_cleared) progress.terminal_cleared = {};
    if (!progress.terminal_cleared[lessonId]) progress.terminal_cleared[lessonId] = [];
    if (!progress.terminal_cleared[lessonId].includes(stepNum)) {
      progress.terminal_cleared[lessonId].push(stepNum);
    }
    localStorage.setItem('devlearn_progress', JSON.stringify(progress));
  }
}

function resetTerminal(stepNum) {
  const output = document.getElementById(`terminal-output-${stepNum}`);
  const input = document.getElementById(`terminal-input-${stepNum}`);
  const sim = document.getElementById(`terminal-sim-${stepNum}`);
  const stepEl = document.getElementById(`step-${stepNum}`);

  if (output) output.innerHTML = '';
  if (input) {
    input.disabled = false;
    input.placeholder = 'コマンドを入力してEnterを押す';
    input.focus();
  }
  if (stepEl) stepEl.classList.remove('step-cleared');

  const result = sim && sim.querySelector('.terminal-result');
  if (result) result.remove();

  // localStorage のクリア状態をリセット
  if (typeof lessonId !== 'undefined') {
    const progress = JSON.parse(localStorage.getItem('devlearn_progress') || '{}');
    if (progress.terminal_cleared && progress.terminal_cleared[lessonId]) {
      progress.terminal_cleared[lessonId] = progress.terminal_cleared[lessonId].filter(function(n) {
        return n !== stepNum;
      });
      localStorage.setItem('devlearn_progress', JSON.stringify(progress));
    }
  }
}

function showTerminalAnswer(stepNum) {
  const hint = document.getElementById(`terminal-answer-${stepNum}`);
  if (!hint) return;
  const data = (typeof terminalData !== 'undefined') ? terminalData[stepNum] : null;
  if (!data || !data.expected || !data.expected[0]) return;

  hint.innerHTML = `&#128161; 正解コマンド：<code class="terminal-answer-code">${escapeHtml(data.expected[0])}</code>　←　自分で入力して試してみましょう`;
  hint.classList.remove('hidden');

  // ボタンを「非表示にする」に変える
  const btn = hint.previousElementSibling.querySelector('.terminal-answer-btn');
  if (btn) {
    btn.textContent = '答えを隠す';
    btn.onclick = function() { hideTerminalAnswer(stepNum); };
  }

  // 入力欄にフォーカス
  const input = document.getElementById(`terminal-input-${stepNum}`);
  if (input && !input.disabled) input.focus();
}

function hideTerminalAnswer(stepNum) {
  const hint = document.getElementById(`terminal-answer-${stepNum}`);
  if (hint) hint.classList.add('hidden');
  const btn = hint && hint.previousElementSibling.querySelector('.terminal-answer-btn');
  if (btn) {
    btn.textContent = '答えを見る';
    btn.onclick = function() { showTerminalAnswer(stepNum); };
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
