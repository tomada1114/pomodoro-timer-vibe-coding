import { useState, useEffect, useRef } from 'react'
import Confetti from 'react-confetti'
import './App.css'

// 言語設定
const languages = {
  en: { code: 'en', name: 'English' },
  ja: { code: 'ja', name: '日本語' },
  es: { code: 'es', name: 'Español' },
  fr: { code: 'fr', name: 'Français' },
  de: { code: 'de', name: 'Deutsch' },
  zh: { code: 'zh', name: '中文' },
  ar: { code: 'ar', name: 'العربية' }
}

const translations = {
  en: {
    session: 'Session',
    workTime: 'Work Time',
    breakTime: 'Break Time',
    longBreakTime: 'Long Break',
    workDurationLabel: 'Work Duration (min)',
    breakDurationLabel: 'Break Duration (min)',
    longBreakDurationLabel: 'Long Break Duration (min)',
    sessionsUntilLongBreakLabel: 'Sessions Until Long Break',
    autoStartWorkLabel: 'Auto-start Work',
    autoStartBreakLabel: 'Auto-start Break',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    darkModeToggle: 'Toggle dark mode',
    languageSelect: 'Select language'
  },
  ja: {
    session: 'セッション',
    workTime: '作業時間',
    breakTime: '休憩時間',
    longBreakTime: '長時間休憩',
    workDurationLabel: '作業時間 (分)',
    breakDurationLabel: '休憩時間 (分)',
    longBreakDurationLabel: '長時間休憩 (分)',
    sessionsUntilLongBreakLabel: '長時間休憩セッション数',
    autoStartWorkLabel: '次の作業を自動スタート',
    autoStartBreakLabel: '次の休憩を自動スタート',
    start: '開始',
    pause: '一時停止',
    reset: 'リセット',
    darkModeToggle: 'ダークモード切り替え',
    languageSelect: '言語選択'
  },
  es: {
    session: 'Sesión',
    workTime: 'Tiempo de Trabajo',
    breakTime: 'Descanso',
    longBreakTime: 'Descanso Largo',
    workDurationLabel: 'Duración del Trabajo (min)',
    breakDurationLabel: 'Duración del Descanso (min)',
    longBreakDurationLabel: 'Duración del Descanso Largo (min)',
    sessionsUntilLongBreakLabel: 'Sesiones Hasta Descanso Largo',
    autoStartWorkLabel: 'Iniciar Trabajo Automáticamente',
    autoStartBreakLabel: 'Iniciar Descanso Automáticamente',
    start: 'Iniciar',
    pause: 'Pausar',
    reset: 'Reiniciar',
    darkModeToggle: 'Alternar modo oscuro',
    languageSelect: 'Seleccionar idioma'
  },
  fr: {
    session: 'Session',
    workTime: 'Temps de Travail',
    breakTime: 'Pause',
    longBreakTime: 'Pause Longue',
    workDurationLabel: 'Durée de Travail (min)',
    breakDurationLabel: 'Durée de Pause (min)',
    longBreakDurationLabel: 'Durée de Pause Longue (min)',
    sessionsUntilLongBreakLabel: 'Sessions Avant Pause Longue',
    autoStartWorkLabel: 'Démarrage Auto du Travail',
    autoStartBreakLabel: 'Démarrage Auto de la Pause',
    start: 'Démarrer',
    pause: 'Pause',
    reset: 'Réinitialiser',
    darkModeToggle: 'Basculer en mode sombre',
    languageSelect: 'Sélectionner la langue'
  },
  de: {
    session: 'Sitzung',
    workTime: 'Arbeitszeit',
    breakTime: 'Pause',
    longBreakTime: 'Lange Pause',
    workDurationLabel: 'Arbeitsdauer (Min)',
    breakDurationLabel: 'Pausendauer (Min)',
    longBreakDurationLabel: 'Lange Pausendauer (Min)',
    sessionsUntilLongBreakLabel: 'Sitzungen bis Lange Pause',
    autoStartWorkLabel: 'Arbeit Automatisch Starten',
    autoStartBreakLabel: 'Pause Automatisch Starten',
    start: 'Starten',
    pause: 'Pausieren',
    reset: 'Zurücksetzen',
    darkModeToggle: 'Dunklen Modus umschalten',
    languageSelect: 'Sprache auswählen'
  },
  zh: {
    session: '会话',
    workTime: '工作时间',
    breakTime: '休息时间',
    longBreakTime: '长休息',
    workDurationLabel: '工作时长（分钟）',
    breakDurationLabel: '休息时长（分钟）',
    longBreakDurationLabel: '长休息时长（分钟）',
    sessionsUntilLongBreakLabel: '长休息前的会话数',
    autoStartWorkLabel: '自动开始工作',
    autoStartBreakLabel: '自动开始休息',
    start: '开始',
    pause: '暂停',
    reset: '重置',
    darkModeToggle: '切换深色模式',
    languageSelect: '选择语言'
  },
  ar: {
    session: 'جلسة',
    workTime: 'وقت العمل',
    breakTime: 'وقت الراحة',
    longBreakTime: 'راحة طويلة',
    workDurationLabel: 'مدة العمل (دقيقة)',
    breakDurationLabel: 'مدة الراحة (دقيقة)',
    longBreakDurationLabel: 'مدة الراحة الطويلة (دقيقة)',
    sessionsUntilLongBreakLabel: 'الجلسات حتى الراحة الطويلة',
    autoStartWorkLabel: 'بدء العمل تلقائياً',
    autoStartBreakLabel: 'بدء الراحة تلقائياً',
    start: 'بدء',
    pause: 'إيقاف مؤقت',
    reset: 'إعادة تعيين',
    darkModeToggle: 'تبديل الوضع المظلم',
    languageSelect: 'اختيار اللغة'
  }
}

// ブラウザの言語設定を取得
const getBrowserLanguage = () => {
  const browserLang = navigator.language || navigator.userLanguage
  const langCode = browserLang.toLowerCase().split('-')[0]
  
  // サポートしている言語コードをチェック
  const supportedLanguages = ['en', 'ja', 'es', 'fr', 'de', 'zh', 'ar']
  if (supportedLanguages.includes(langCode)) {
    return langCode
  }
  
  // 中国語の特別なケース（zh-cn, zh-tw等）
  if (browserLang.toLowerCase().startsWith('zh')) {
    return 'zh'
  }
  
  // デフォルトは英語
  return 'en'
}

function App() {
  const [workDuration, setWorkDuration] = useState(25)
  const [breakDuration, setBreakDuration] = useState(5)
  const [longBreakDuration, setLongBreakDuration] = useState(15)
  const [sessionsUntilLongBreak, setSessionsUntilLongBreak] = useState(4)
  const [autoStartWork, setAutoStartWork] = useState(false)
  const [autoStartBreak, setAutoStartBreak] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [language, setLanguage] = useState(getBrowserLanguage())
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25分 = 1500秒
  const [isActive, setIsActive] = useState(false)
  const [isWorkTime, setIsWorkTime] = useState(true)
  const [isLongBreak, setIsLongBreak] = useState(false)
  const [sessionCount, setSessionCount] = useState(1)
  const intervalRef = useRef(null)

  // 翻訳テキストを取得する関数
  const t = (key) => translations[language][key]

  // 通知音を再生する関数
  const playNotificationSound = () => {
    const audio = new Audio()
    // 基本的なビープ音を生成
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 800 // 800Hzの音
    oscillator.type = 'sine'
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1)
      }, 10)
    } else if (timeLeft === 0) {
      // 時間切れ時の処理
      setIsActive(false)
      playNotificationSound() // 通知音を再生
      if (isWorkTime) {
        // 作業時間終了 -> 紙吹雪を表示
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 3000) // 3秒後に紙吹雪を停止
        
        // 作業時間終了 -> 休憩時間開始
        setIsWorkTime(false)
        // 長時間休憩の判定
        if (sessionCount % sessionsUntilLongBreak === 0) {
          setIsLongBreak(true)
          setTimeLeft(longBreakDuration * 60)
        } else {
          setIsLongBreak(false)
          setTimeLeft(breakDuration * 60)
        }
        // 自動で休憩開始
        if (autoStartBreak) {
          setIsActive(true)
        } else {
          setIsActive(false)
        }
      } else {
        // 休憩時間終了 -> 作業時間開始
        setIsWorkTime(true)
        setIsLongBreak(false)
        setTimeLeft(workDuration * 60)
        if (!isLongBreak) {
          setSessionCount(prev => prev + 1)
        }
        // 自動で作業開始
        if (autoStartWork) {
          setIsActive(true)
        } else {
          setIsActive(false)
        }
      }
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isActive, timeLeft, isWorkTime])

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setIsWorkTime(true)
    setIsLongBreak(false)
    setTimeLeft(workDuration * 60)
    clearInterval(intervalRef.current)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getProgress = () => {
    let totalTime
    if (isWorkTime) {
      totalTime = workDuration * 60
    } else if (isLongBreak) {
      totalTime = longBreakDuration * 60
    } else {
      totalTime = breakDuration * 60
    }
    return ((totalTime - timeLeft) / totalTime) * 100
  }

  const handleWorkDurationChange = (e) => {
    const value = parseInt(e.target.value) || 1
    setWorkDuration(value)
    if (isWorkTime && !isActive) {
      setTimeLeft(value * 60)
    }
  }

  const handleBreakDurationChange = (e) => {
    const value = parseInt(e.target.value) || 1
    setBreakDuration(value)
    if (!isWorkTime && !isLongBreak && !isActive) {
      setTimeLeft(value * 60)
    }
  }

  const handleLongBreakDurationChange = (e) => {
    const value = parseInt(e.target.value) || 1
    setLongBreakDuration(value)
    if (!isWorkTime && isLongBreak && !isActive) {
      setTimeLeft(value * 60)
    }
  }

  const handleSessionsUntilLongBreakChange = (e) => {
    const value = parseInt(e.target.value) || 1
    setSessionsUntilLongBreak(value)
  }

  return (
    <div className={`app ${isDarkMode ? 'dark' : ''} ${language === 'ar' ? 'rtl' : ''}`}>
      {showConfetti && <Confetti numberOfPieces={500} />}
      <div className="timer-container">
        <div className="top-controls">
          <div className="language-select-wrapper">
            <select 
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label={t('languageSelect')}
            >
              {Object.values(languages).map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          <button 
            className="dark-mode-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label={t('darkModeToggle')}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
        <div className="session-info">
          <span className="session-count">{t('session')} {sessionCount}</span>
          <span className={`status ${isWorkTime ? 'work' : isLongBreak ? 'long-break' : 'break'}`}>
            {isWorkTime ? t('workTime') : isLongBreak ? t('longBreakTime') : t('breakTime')}
          </span>
        </div>

        <div className="settings">
          <div className="setting-item">
            <label htmlFor="work-duration">{t('workDurationLabel')}</label>
            <input
              id="work-duration"
              type="number"
              min="1"
              max="99"
              value={workDuration}
              onChange={handleWorkDurationChange}
              disabled={isActive}
            />
          </div>
          <div className="setting-item">
            <label htmlFor="break-duration">{t('breakDurationLabel')}</label>
            <input
              id="break-duration"
              type="number"
              min="1"
              max="99"
              value={breakDuration}
              onChange={handleBreakDurationChange}
              disabled={isActive}
            />
          </div>
          <div className="setting-item">
            <label htmlFor="long-break-duration">{t('longBreakDurationLabel')}</label>
            <input
              id="long-break-duration"
              type="number"
              min="1"
              max="99"
              value={longBreakDuration}
              onChange={handleLongBreakDurationChange}
              disabled={isActive}
            />
          </div>
          <div className="setting-item">
            <label htmlFor="sessions-until-long-break">{t('sessionsUntilLongBreakLabel')}</label>
            <input
              id="sessions-until-long-break"
              type="number"
              min="1"
              max="99"
              value={sessionsUntilLongBreak}
              onChange={handleSessionsUntilLongBreakChange}
              disabled={isActive}
            />
          </div>
        </div>

        <div className="auto-start-settings">
          <div className="toggle-item">
            <label htmlFor="auto-start-work">
              <input
                id="auto-start-work"
                type="checkbox"
                checked={autoStartWork}
                onChange={(e) => setAutoStartWork(e.target.checked)}
                disabled={isActive}
              />
              <span className="toggle-label">{t('autoStartWorkLabel')}</span>
            </label>
          </div>
          <div className="toggle-item">
            <label htmlFor="auto-start-break">
              <input
                id="auto-start-break"
                type="checkbox"
                checked={autoStartBreak}
                onChange={(e) => setAutoStartBreak(e.target.checked)}
                disabled={isActive}
              />
              <span className="toggle-label">{t('autoStartBreakLabel')}</span>
            </label>
          </div>
        </div>

        <div className="timer-circle">
          <svg className="progress-ring" width="300" height="300">
            <circle
              className="progress-ring-background"
              cx="150"
              cy="150"
              r="140"
            />
            <circle
              className={`progress-ring-fill ${isWorkTime ? 'work' : isLongBreak ? 'long-break' : 'break'}`}
              cx="150"
              cy="150"
              r="140"
              style={{
                strokeDashoffset: 879.6 - (879.6 * getProgress()) / 100
              }}
            />
          </svg>
          <div className="timer-display">
            <div className="time">{formatTime(timeLeft)}</div>
          </div>
        </div>

        <div className="controls">
          <button
            className={`control-btn primary ${isActive ? 'pause' : 'start'}`}
            onClick={toggleTimer}
          >
            {isActive ? t('pause') : t('start')}
          </button>
          <button
            className="control-btn secondary"
            onClick={resetTimer}
          >
            {t('reset')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
