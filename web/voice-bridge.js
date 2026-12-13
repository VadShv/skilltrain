// STT/TTS Bridge: uses browser Web Speech API for voice training
// Injected into SPA to enable live speech recognition and synthesis
(function() {
  if (typeof window === 'undefined') return;

  let recognition = null;
  let synthesis = window.speechSynthesis || null;
  let active = false;
  let ws = null;

  function log(msg) { console.log('[STT/TTS]', msg); }

  // Initialize SpeechRecognition
  function initRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { log('SpeechRecognition not available'); return null; }
    const r = new SR();
    r.lang = 'ru-RU';
    r.continuous = true;
    r.interimResults = false;
    return r;
  }

  // Speak text using SpeechSynthesis
  function speak(text) {
    if (!synthesis || !text) return;
    synthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ru-RU';
    utter.rate = 1.0;
    utter.pitch = 1.0;
    const voices = synthesis.getVoices();
    const ruVoice = voices.find(v => v.lang.startsWith('ru'));
    if (ruVoice) utter.voice = ruVoice;
    synthesis.speak(utter);
    log('TTS: ' + text.slice(0, 50));
  }

  // Connect to voice session WebSocket
  function connectVoiceSession(gameId) {
    if (ws && ws.readyState === WebSocket.OPEN) return ws;
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.hostname + ':' + location.port + '/ai-agent/bridge-' + Date.now());
    ws.onopen = () => {
      log('Voice session connected');
      ws.send(JSON.stringify({ type: 'start-session', gameId: gameId }));
    };
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'ai-message' && msg.content) {
          speak(msg.content);
          window.__voiceAiMessage?.(msg.content);
        } else if (msg.type === 'session-complete') {
          log('Session complete');
          stopRecognition();
        }
      } catch (e) {}
    };
    ws.onclose = () => { log('Voice session closed'); active = false; };
    ws.onerror = () => { log('Voice session error'); };
    return ws;
  }

  // Start speech recognition
  function startRecognition(gameId) {
    if (active) return;
    recognition = initRecognition();
    if (!recognition) return;
    active = true;
    connectVoiceSession(gameId);

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          const text = event.results[i][0].transcript;
          log('STT: ' + text.slice(0, 50));
          window.__voiceUserMessage?.(text);
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'user-message', content: text }));
          }
        }
      }
    };
    recognition.onerror = (event) => { log('STT error: ' + event.error); };
    recognition.onend = () => { if (active) try { recognition.start(); } catch(e) {} };

    try { recognition.start(); log('STT started'); } catch(e) { log('STT start error: ' + e); }
  }

  function stopRecognition() {
    active = false;
    if (recognition) { try { recognition.stop(); } catch(e) {} recognition = null; }
    if (ws) { try { ws.close(); } catch(e) {} ws = null; }
    if (synthesis) synthesis.cancel();
  }

  // Public API
  window.__voiceBridge = {
    start: startRecognition,
    stop: stopRecognition,
    speak: speak,
    isAvailable: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
    ttsAvailable: !!synthesis
  };

  log('Bridge loaded (STT: ' + !!(window.SpeechRecognition || window.webkitSpeechRecognition) + ', TTS: ' + !!synthesis + ')');
})();
