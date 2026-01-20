import React, { useState, useEffect, useReducer, useCallback, createContext, useContext, useRef, memo, useMemo } from 'react';
import { Terminal as TerminalIcon, Music, FileText, Settings, Folder, Image, Code, Cpu, Activity, Zap, Globe, MessageCircle, Camera, Palette, Minimize2, Maximize2, X, Volume2, VolumeX, Clock, Wifi, Battery, ChevronRight, Play, Pause, SkipForward, SkipBack, Search, Plus, Trash2, Download, Upload, RefreshCw } from 'lucide-react';

// ==================== ENHANCED SYSTEM CONTEXT ====================
const SystemContext = createContext(null);

const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) throw new Error('useSystem must be used within SystemProvider');
  return context;
};

// ==================== ADVANCED WALLPAPERS ====================
const WALLPAPERS = {
  cosmic: {
    gradient: 'linear-gradient(135deg, #0a0e27 0%, #1a1a3e 25%, #2d1b4e 50%, #1a1a3e 75%, #0a0e27 100%)',
    stars: true,
    name: 'Cosmic Night'
  },
  aurora: {
    gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    overlay: 'radial-gradient(circle at 30% 20%, rgba(126, 213, 111, 0.3) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(134, 239, 172, 0.2) 0%, transparent 50%)',
    name: 'Aurora Borealis'
  },
  cyberpunk: {
    gradient: 'linear-gradient(135deg, #1a0933 0%, #2d1b4e 50%, #8b5cf6 100%)',
    grid: true,
    name: 'Cyberpunk Grid'
  },
  neon: {
    gradient: 'linear-gradient(135deg, #ff006e 0%, #8338ec 50%, #3a86ff 100%)',
    glow: true,
    name: 'Neon Dreams'
  },
  matrix: {
    gradient: 'linear-gradient(135deg, #000000 0%, #0d1b0d 50%, #001a00 100%)',
    particles: true,
    name: 'Digital Matrix'
  },
  sunset: {
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 25%, #c44569 50%, #6c5b7b 75%, #355c7d 100%)',
    name: 'Digital Sunset'
  },
  ocean: {
    gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 33%, #2c5364 66%, #1a4d5f 100%)',
    waves: true,
    name: 'Deep Ocean'
  },
  synthwave: {
    gradient: 'linear-gradient(180deg, #2b0548 0%, #7b2d8f 25%, #d946ef 50%, #f97316 75%, #fbbf24 100%)',
    grid: true,
    sun: true,
    name: 'Synthwave Retro'
  }
};

// ==================== PARTICLE SYSTEM ====================
const ParticleBackground = memo(({ type, wallpaper }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Initialize particles based on type
    if (wallpaper.stars) {
      // Cosmic stars
      particlesRef.current = Array.from({ length: 200 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speedY: Math.random() * 0.3,
        opacity: Math.random()
      }));
    } else if (wallpaper.particles) {
      // Matrix rain
      particlesRef.current = Array.from({ length: 100 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        speed: Math.random() * 3 + 2,
        char: String.fromCharCode(0x30A0 + Math.random() * 96),
        opacity: Math.random()
      }));
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (wallpaper.stars) {
        // Animate stars
        particlesRef.current.forEach((particle, i) => {
          ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();

          particle.y += particle.speedY;
          particle.opacity = Math.sin(Date.now() * 0.001 + i) * 0.5 + 0.5;

          if (particle.y > canvas.height) {
            particle.y = 0;
            particle.x = Math.random() * canvas.width;
          }
        });
      } else if (wallpaper.particles) {
        // Animate matrix rain
        ctx.fillStyle = 'rgba(0, 255, 70, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particlesRef.current.forEach((particle) => {
          ctx.fillStyle = `rgba(0, 255, 70, ${particle.opacity})`;
          ctx.font = '14px monospace';
          ctx.fillText(particle.char, particle.x, particle.y);

          particle.y += particle.speed;

          if (particle.y > canvas.height) {
            particle.y = -20;
            particle.x = Math.random() * canvas.width;
            particle.char = String.fromCharCode(0x30A0 + Math.random() * 96);
          }
        });
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    if (wallpaper.stars || wallpaper.particles) {
      animate();
    }

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [wallpaper]);

  if (!wallpaper.stars && !wallpaper.particles) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1
      }}
    />
  );
});

// ==================== ENHANCED GLITCH EFFECTS ====================
const useAdvancedGlitch = (enabled = true, intensity = 'medium') => {
  const [glitchState, setGlitchState] = useState({
    isGlitching: false,
    offsetX: 0,
    offsetY: 0,
    hueRotate: 0
  });

  useEffect(() => {
    if (!enabled) return;

    const triggerGlitch = () => {
      const chance = intensity === 'low' ? 0.05 : intensity === 'high' ? 0.2 : 0.1;

      if (Math.random() < chance) {
        setGlitchState({
          isGlitching: true,
          offsetX: (Math.random() - 0.5) * 10,
          offsetY: (Math.random() - 0.5) * 10,
          hueRotate: Math.random() * 360
        });

        setTimeout(() => {
          setGlitchState({
            isGlitching: false,
            offsetX: 0,
            offsetY: 0,
            hueRotate: 0
          });
        }, 150);
      }
    };

    const interval = setInterval(triggerGlitch, 3000);
    return () => clearInterval(interval);
  }, [enabled, intensity]);

  return glitchState;
};

// ==================== AUDIO VISUALIZER ====================
const AudioVisualizer = memo(({ isPlaying, bars = 20 }) => {
  const [heights, setHeights] = useState(Array(bars).fill(20));

  useEffect(() => {
    if (!isPlaying) {
      setHeights(Array(bars).fill(20));
      return;
    }

    const animate = () => {
      setHeights(Array(bars).fill(0).map(() => Math.random() * 60 + 20));
    };

    const interval = setInterval(animate, 100);
    return () => clearInterval(interval);
  }, [isPlaying, bars]);

  return (
    <div style={styles.visualizer}>
      {heights.map((height, i) => (
        <div
          key={i}
          style={{
            ...styles.visualizerBar,
            height: `${height}%`,
            animationDelay: `${i * 0.05}s`
          }}
        />
      ))}
    </div>
  );
});

// ==================== ENHANCED REDUCER ====================
const ACTIONS = {
  OPEN_APP: 'OPEN_APP',
  CLOSE_APP: 'CLOSE_APP',
  FOCUS_APP: 'FOCUS_APP',
  MINIMIZE_APP: 'MINIMIZE_APP',
  MAXIMIZE_APP: 'MAXIMIZE_APP',
  UPDATE_POSITION: 'UPDATE_POSITION',
  UPDATE_SIZE: 'UPDATE_SIZE',
  SET_WALLPAPER: 'SET_WALLPAPER',
  SET_VOLUME: 'SET_VOLUME',
  SET_BRIGHTNESS: 'SET_BRIGHTNESS',
  TOGGLE_MUTE: 'TOGGLE_MUTE',
  BOOT_COMPLETE: 'BOOT_COMPLETE',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  UPDATE_SYSTEM_STATS: 'UPDATE_SYSTEM_STATS'
};

const initialState = {
  apps: [],
  focusedAppId: null,
  nextZIndex: 100,
  wallpaper: 'cosmic',
  volume: 70,
  brightness: 80,
  isMuted: false,
  booted: false,
  notifications: [],
  systemStats: {
    cpu: 45,
    ram: 62,
    network: 98,
    time: new Date().toLocaleTimeString()
  }
};

const systemReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.BOOT_COMPLETE:
      return { ...state, booted: true };

    case ACTIONS.OPEN_APP: {
      const exists = state.apps.find(app => app.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          focusedAppId: exists.id,
          apps: state.apps.map(app =>
            app.id === exists.id ? { ...app, minimized: false, zIndex: state.nextZIndex } : app
          ),
          nextZIndex: state.nextZIndex + 1
        };
      }

      const newApp = {
        ...action.payload,
        zIndex: state.nextZIndex,
        minimized: false,
        maximized: false,
        position: { x: 80 + state.apps.length * 40, y: 60 + state.apps.length * 40 },
        size: action.payload.defaultSize || { width: 700, height: 500 }
      };

      return {
        ...state,
        apps: [...state.apps, newApp],
        focusedAppId: newApp.id,
        nextZIndex: state.nextZIndex + 1
      };
    }

    case ACTIONS.CLOSE_APP:
      return {
        ...state,
        apps: state.apps.filter(app => app.id !== action.payload),
        focusedAppId: state.focusedAppId === action.payload ? null : state.focusedAppId
      };

    case ACTIONS.FOCUS_APP:
      return {
        ...state,
        focusedAppId: action.payload,
        apps: state.apps.map(app =>
          app.id === action.payload ? { ...app, zIndex: state.nextZIndex } : app
        ),
        nextZIndex: state.nextZIndex + 1
      };

    case ACTIONS.MINIMIZE_APP:
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.payload ? { ...app, minimized: true } : app
        ),
        focusedAppId: state.focusedAppId === action.payload ? null : state.focusedAppId
      };

    case ACTIONS.MAXIMIZE_APP:
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.payload ? { ...app, maximized: !app.maximized } : app
        )
      };

    case ACTIONS.UPDATE_POSITION:
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.payload.id ? { ...app, position: action.payload.position } : app
        )
      };

    case ACTIONS.UPDATE_SIZE:
      return {
        ...state,
        apps: state.apps.map(app =>
          app.id === action.payload.id ? { ...app, size: action.payload.size } : app
        )
      };

    case ACTIONS.SET_WALLPAPER:
      return { ...state, wallpaper: action.payload };

    case ACTIONS.SET_VOLUME:
      return { ...state, volume: action.payload, isMuted: false };

    case ACTIONS.SET_BRIGHTNESS:
      return { ...state, brightness: action.payload };

    case ACTIONS.TOGGLE_MUTE:
      return { ...state, isMuted: !state.isMuted };

    case ACTIONS.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [...state.notifications, { ...action.payload, id: Date.now() }]
      };

    case ACTIONS.REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      };

    case ACTIONS.UPDATE_SYSTEM_STATS:
      return {
        ...state,
        systemStats: { ...state.systemStats, ...action.payload }
      };

    default:
      return state;
  }
};

// ==================== NOTIFICATION SYSTEM ====================
const NotificationCenter = memo(() => {
  const { state, dispatch } = useSystem();

  useEffect(() => {
    const timers = state.notifications.map(notification =>
      setTimeout(() => {
        dispatch({ type: ACTIONS.REMOVE_NOTIFICATION, payload: notification.id });
      }, 4000)
    );

    return () => timers.forEach(clearTimeout);
  }, [state.notifications, dispatch]);

  if (state.notifications.length === 0) return null;

  return (
    <div style={styles.notificationContainer}>
      {state.notifications.map((notification, index) => (
        <div
          key={notification.id}
          style={{
            ...styles.notification,
            animation: 'slideInRight 0.3s ease-out',
            animationDelay: `${index * 0.1}s`
          }}
        >
          <div style={styles.notificationIcon}>
            {notification.icon || '🔔'}
          </div>
          <div style={styles.notificationContent}>
            <div style={styles.notificationTitle}>{notification.title}</div>
            <div style={styles.notificationMessage}>{notification.message}</div>
          </div>
          <button
            onClick={() => dispatch({ type: ACTIONS.REMOVE_NOTIFICATION, payload: notification.id })}
            style={styles.notificationClose}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
});

// ==================== ENHANCED WINDOW COMPONENT ====================
const Window = memo(({ app, children }) => {
  const { dispatch, state } = useSystem();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isShaking, setIsShaking] = useState(false);
  const windowRef = useRef(null);

  const isFocused = state.focusedAppId === app.id;

  const handleMouseDown = useCallback((e) => {
    if (e.target.closest('.window-controls')) return;

    dispatch({ type: ACTIONS.FOCUS_APP, payload: app.id });
    setIsDragging(true);

    const rect = windowRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  }, [app.id, dispatch]);

  const handleResizeStart = useCallback((e) => {
    e.stopPropagation();
    setIsResizing(true);
    dispatch({ type: ACTIONS.FOCUS_APP, payload: app.id });
  }, [app.id, dispatch]);

  const handleDoubleClick = useCallback(() => {
    dispatch({ type: ACTIONS.MAXIMIZE_APP, payload: app.id });
  }, [app.id, dispatch]);

  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - 100));
        const newY = Math.max(0, Math.min(e.clientY - dragOffset.y, window.innerHeight - 100));

        dispatch({
          type: ACTIONS.UPDATE_POSITION,
          payload: {
            id: app.id,
            position: { x: newX, y: newY }
          }
        });
      }

      if (isResizing) {
        const rect = windowRef.current.getBoundingClientRect();
        const newWidth = Math.max(400, e.clientX - rect.left);
        const newHeight = Math.max(300, e.clientY - rect.top);

        dispatch({
          type: ACTIONS.UPDATE_SIZE,
          payload: {
            id: app.id,
            size: { width: newWidth, height: newHeight }
          }
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, app.id, dispatch]);

  if (app.minimized) return null;

  const windowStyle = {
    position: 'absolute',
    left: app.maximized ? 0 : app.position.x,
    top: app.maximized ? 0 : app.position.y,
    width: app.maximized ? '100%' : app.size.width,
    height: app.maximized ? 'calc(100% - 60px)' : app.size.height,
    zIndex: app.zIndex,
    background: 'rgba(10, 10, 20, 0.98)',
    backdropFilter: 'blur(40px) saturate(180%)',
    border: `1px solid ${isFocused ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.1)'}`,
    borderRadius: app.maximized ? 0 : '16px',
    overflow: 'hidden',
    boxShadow: isFocused
      ? '0 0 60px rgba(139, 92, 246, 0.4), 0 25px 60px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(255, 255, 255, 0.05)'
      : '0 15px 40px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.03)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s, border-color 0.3s',
    display: 'flex',
    flexDirection: 'column',
    animation: isShaking ? 'shake 0.5s' : 'windowAppear 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: isDragging ? 'scale(1.02)' : 'scale(1)'
  };

  return (
    <div ref={windowRef} style={windowStyle}>
      <div
        style={{
          ...styles.titleBar,
          background: isFocused
            ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)'
            : 'rgba(15, 15, 25, 0.95)'
        }}
        onMouseDown={handleMouseDown}
        onDoubleClick={handleDoubleClick}
      >
        <div style={styles.titleBarLeft}>
          {app.icon && <app.icon size={18} style={{ color: isFocused ? '#8b5cf6' : '#888' }} />}
          <span style={{
            ...styles.titleBarText,
            color: isFocused ? '#fff' : '#aaa'
          }}>
            {app.title}
          </span>
        </div>

        <div className="window-controls" style={styles.windowControls}>
          <button
            onClick={() => dispatch({ type: ACTIONS.MINIMIZE_APP, payload: app.id })}
            style={styles.controlBtn}
            onMouseEnter={(e) => e.target.style.background = 'rgba(251, 191, 36, 0.2)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
          >
            <Minimize2 size={14} />
          </button>
          <button
            onClick={() => dispatch({ type: ACTIONS.MAXIMIZE_APP, payload: app.id })}
            style={styles.controlBtn}
            onMouseEnter={(e) => e.target.style.background = 'rgba(34, 197, 94, 0.2)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
          >
            <Maximize2 size={14} />
          </button>
          <button
            onClick={() => {
              setIsShaking(true);
              setTimeout(() => {
                dispatch({ type: ACTIONS.CLOSE_APP, payload: app.id });
              }, 300);
            }}
            style={styles.controlBtn}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(239, 68, 68, 0.2)';
              e.target.style.color = '#ef4444';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
              e.target.style.color = '#aaa';
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div style={styles.windowContent}>
        {children}
      </div>

      {!app.maximized && (
        <div
          style={styles.resizeHandle}
          onMouseDown={handleResizeStart}
        >
          <div style={styles.resizeIndicator} />
        </div>
      )}
    </div>
  );
});

// ==================== ENHANCED TERMINAL APP ====================
const Terminal = memo(() => {
  const { dispatch } = useSystem();
  const [history, setHistory] = useState([
    { type: 'system', text: '╔═══════════════════════════════════════════╗' },
    { type: 'system', text: '║   NEON OS TERMINAL v2.0 - QUANTUM CORE   ║' },
    { type: 'system', text: '╚═══════════════════════════════════════════╝' },
    { type: 'output', text: '' },
    { type: 'output', text: 'Type "help" for available commands' },
    { type: 'output', text: 'Type "clear" to clear the terminal' }
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  const commands = {
    help: () => [
      '',
      '╭─ AVAILABLE COMMANDS ─────────────────────────╮',
      '│  help       Show this help message          │',
      '│  about      About NEON OS                   │',
      '│  whoami     User information                │',
      '│  ls         List files and directories      │',
      '│  cat        Read file contents              │',
      '│  clear      Clear terminal history          │',
      '│  date       Show current date/time          │',
      '│  neofetch   System information              │',
      '│  skills     Technical skills                │',
      '│  projects   List projects                   │',
      '│  contact    Contact information             │',
      '│  matrix     Enter the matrix...             │',
      '╰──────────────────────────────────────────────╯',
      ''
    ],
    about: () => [
      '',
      '🌟 NEON OS - A Cyberpunk Operating System',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'A fully functional browser-based OS built with React',
      'Features: Window management, music player, text editor, and more',
      'Designed with synthwave aesthetics and modern UX',
      ''
    ],
    whoami: () => [
      '',
      '👨‍💻 SYSTEM ADMINISTRATOR',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'Role: Full-Stack Developer & UI/UX Designer',
      'Focus: Building immersive web experiences',
      'Stack: React • TypeScript • Node.js • Python',
      ''
    ],
    ls: () => [
      '',
      '📁 /home/user',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'drwxr-xr-x  Documents/',
      'drwxr-xr-x  Projects/',
      'drwxr-xr-x  Pictures/',
      '-rw-r--r--  README.md',
      '-rw-r--r--  config.json',
      ''
    ],
    cat: (args) => {
      if (!args || args.length === 0) {
        return ['', 'Usage: cat <filename>', ''];
      }
      if (args[0] === 'README.md') {
        return [
          '',
          '# NEON OS',
          '',
          'Welcome to the future of web-based operating systems.',
          'This is a demonstration of advanced React techniques,',
          'state management, and creative UI design.',
          '',
          '## Features',
          '- Window management system',
          '- Multiple applications',
          '- Terminal emulator',
          '- Music player with visualizer',
          '- Text editor with auto-save',
          '- File manager',
          '- Settings panel',
          ''
        ];
      }
      return ['', `cat: ${args[0]}: No such file or directory`, ''];
    },
    clear: () => 'CLEAR',
    date: () => ['', new Date().toString(), ''],
    neofetch: () => [
      '',
      '    ███╗   ██╗███████╗ ██████╗ ███╗   ██╗',
      '    ████╗  ██║██╔════╝██╔═══██╗████╗  ██║',
      '    ██╔██╗ ██║█████╗  ██║   ██║██╔██╗ ██║',
      '    ██║╚██╗██║██╔══╝  ██║   ██║██║╚██╗██║',
      '    ██║ ╚████║███████╗╚██████╔╝██║ ╚████║',
      '    ╚═╝  ╚═══╝╚══════╝ ╚═════╝ ╚═╝  ╚═══╝',
      '',
      '  OS: NEON OS v2.0',
      '  Kernel: React 18.x',
      '  Shell: NeoShell 2.0',
      '  Resolution: ' + window.innerWidth + 'x' + window.innerHeight,
      '  CPU: JavaScript V8 Engine',
      '  Memory: ' + (navigator.deviceMemory || '?') + ' GB',
      '  Uptime: ∞',
      ''
    ],
    skills: () => [
      '',
      '💻 TECHNICAL SKILLS',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  Frontend:',
      '    ▸ React, Next.js, Vue.js',
      '    ▸ TypeScript, JavaScript ES6+',
      '    ▸ CSS3, Sass, Tailwind, Styled Components',
      '    ▸ Three.js, D3.js, Framer Motion',
      '',
      '  Backend:',
      '    ▸ Node.js, Express, FastAPI',
      '    ▸ Python, Go',
      '    ▸ PostgreSQL, MongoDB, Redis',
      '',
      '  Tools & DevOps:',
      '    ▸ Git, Docker, Kubernetes',
      '    ▸ AWS, Vercel, Netlify',
      '    ▸ Webpack, Vite, Rollup',
      ''
    ],
    projects: () => [
      '',
      '🚀 FEATURED PROJECTS',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  1. NEON OS',
      '     Browser-based operating system with full window management',
      '',
      '  2. Quantum UI Kit',
      '     Advanced React component library with 100+ components',
      '',
      '  3. CodeStream',
      '     Real-time collaborative code editor',
      '',
      '  4. DataViz Studio',
      '     Interactive data visualization platform',
      '',
      '  5. Neural Network Playground',
      '     Visual ML model builder and trainer',
      ''
    ],
    contact: () => [
      '',
      '📬 CONTACT INFORMATION',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '  Email:    developer@neonos.dev',
      '  GitHub:   github.com/neonos',
      '  LinkedIn: linkedin.com/in/neonos',
      '  Twitter:  @neonos_dev',
      '  Website:  neonos.dev',
      ''
    ],
    matrix: () => {
      dispatch({
        type: ACTIONS.ADD_NOTIFICATION,
        payload: {
          title: 'Wake up, Neo...',
          message: 'The Matrix has you.',
          icon: '🔴'
        }
      });
      return [
        '',
        'Entering the Matrix...',
        '█▓▒░ LOADING ░▒▓█',
        '',
        'Wake up, Neo...',
        'The Matrix has you...',
        'Follow the white rabbit.',
        '',
        '🐰',
        ''
      ];
    }
  };

  const executeCommand = useCallback((cmd) => {
    const trimmed = cmd.trim();

    if (trimmed === '') return;

    setCommandHistory(prev => [...prev, trimmed]);
    setHistoryIndex(-1);

    setHistory(prev => [...prev, { type: 'input', text: `$ ${cmd}` }]);

    const [command, ...args] = trimmed.toLowerCase().split(' ');

    if (commands[command]) {
      const output = commands[command](args);

      if (output === 'CLEAR') {
        setHistory([]);
      } else {
        setHistory(prev => [
          ...prev,
          ...output.map(line => ({ type: 'output', text: line }))
        ]);
      }
    } else {
      setHistory(prev => [
        ...prev,
        { type: 'error', text: `Command not found: ${command}` },
        { type: 'error', text: `Type 'help' for available commands` }
      ]);
    }

    setInput('');
  }, [dispatch]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const commandNames = Object.keys(commands);
      const matches = commandNames.filter(cmd => cmd.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  }, [input, commandHistory, historyIndex, executeCommand]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div style={styles.terminal} onClick={() => inputRef.current?.focus()}>
      <div ref={outputRef} style={styles.terminalOutput}>
        {history.map((line, i) => (
          <div
            key={i}
            style={{
              ...styles.terminalLine,
              color: line.type === 'error'
                ? '#ef4444'
                : line.type === 'input'
                  ? '#8b5cf6'
                  : line.type === 'system'
                    ? '#06b6d4'
                    : '#e5e7eb',
              fontWeight: line.type === 'input' || line.type === 'system' ? '600' : '400'
            }}
          >
            {line.text}
          </div>
        ))}
      </div>

      <div style={styles.terminalInputContainer}>
        <span style={styles.terminalPrompt}>❯</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.terminalInput}
          autoFocus
          spellCheck={false}
        />
        <span style={styles.terminalCursor}>▊</span>
      </div>
    </div>
  );
});

// ==================== ENHANCED MUSIC PLAYER ====================
const MusicPlayer = memo(() => {
  const { state, dispatch } = useSystem();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [rotation, setRotation] = useState(0);
  const animationRef = useRef(null);

  const tracks = [
    { title: 'Neon Skyline', artist: 'Cyber Dreams', duration: 195, color: '#8b5cf6' },
    { title: 'Digital Horizons', artist: 'Synthwave Collective', duration: 220, color: '#3b82f6' },
    { title: 'Electric Pulse', artist: 'NEON', duration: 180, color: '#ec4899' },
    { title: 'Quantum Beats', artist: 'Future Bass', duration: 210, color: '#06b6d4' },
    { title: 'Retro Future', artist: 'Vaporwave Inc.', duration: 240, color: '#f59e0b' }
  ];

  const [currentTrack, setCurrentTrack] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setRotation(r => (r + 2) % 360);
        setCurrentTime(t => {
          const newTime = t + 0.016;
          if (newTime >= tracks[currentTrack].duration) {
            setCurrentTrack((currentTrack + 1) % tracks.length);
            return 0;
          }
          return newTime;
        });
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, currentTrack, tracks]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePrevious = () => {
    setCurrentTrack((currentTrack - 1 + tracks.length) % tracks.length);
    setCurrentTime(0);
  };

  const handleNext = () => {
    setCurrentTrack((currentTrack + 1) % tracks.length);
    setCurrentTime(0);
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    setCurrentTime(percent * tracks[currentTrack].duration);
  };

  return (
    <div style={styles.musicPlayer}>
      <div style={styles.albumArtContainer}>
        <div
          style={{
            ...styles.albumArt,
            transform: `rotate(${rotation}deg)`,
            background: `linear-gradient(135deg, ${tracks[currentTrack].color} 0%, rgba(0,0,0,0.8) 100%)`
          }}
        >
          <div style={styles.albumCenter}>
            <Music size={40} color="#fff" />
          </div>
        </div>
        <div style={styles.albumGlow} />
      </div>

      <AudioVisualizer isPlaying={isPlaying} bars={25} />

      <div style={styles.trackInfo}>
        <div style={styles.trackTitle}>{tracks[currentTrack].title}</div>
        <div style={styles.trackArtist}>{tracks[currentTrack].artist}</div>
      </div>

      <div style={styles.progressContainer} onClick={handleSeek}>
        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${(currentTime / tracks[currentTrack].duration) * 100}%`,
              background: `linear-gradient(90deg, ${tracks[currentTrack].color}, ${tracks[currentTrack].color}dd)`
            }}
          />
          <div
            style={{
              ...styles.progressThumb,
              left: `${(currentTime / tracks[currentTrack].duration) * 100}%`,
              background: tracks[currentTrack].color
            }}
          />
        </div>
      </div>

      <div style={styles.timeDisplay}>
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(tracks[currentTrack].duration)}</span>
      </div>

      <div style={styles.playerControls}>
        <button onClick={handlePrevious} style={styles.playerBtn}>
          <SkipBack size={20} />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            ...styles.playerBtnMain,
            background: `linear-gradient(135deg, ${tracks[currentTrack].color}, ${tracks[currentTrack].color}cc)`
          }}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} style={{ marginLeft: 2 }} />}
        </button>
        <button onClick={handleNext} style={styles.playerBtn}>
          <SkipForward size={20} />
        </button>
      </div>

      <div style={styles.volumeControl}>
        <button
          onClick={() => dispatch({ type: ACTIONS.TOGGLE_MUTE })}
          style={styles.volumeBtn}
        >
          {state.isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input
          type="range"
          min="0"
          max="100"
          value={state.isMuted ? 0 : state.volume}
          onChange={(e) => dispatch({ type: ACTIONS.SET_VOLUME, payload: parseInt(e.target.value) })}
          style={styles.volumeSlider}
        />
        <span style={styles.volumeText}>{state.isMuted ? 0 : state.volume}%</span>
      </div>

      <div style={styles.trackList}>
        <div style={styles.trackListHeader}>Playlist</div>
        {tracks.map((track, index) => (
          <div
            key={index}
            onClick={() => {
              setCurrentTrack(index);
              setCurrentTime(0);
            }}
            style={{
              ...styles.trackListItem,
              background: index === currentTrack ? `${track.color}22` : 'transparent',
              borderLeft: index === currentTrack ? `3px solid ${track.color}` : '3px solid transparent'
            }}
          >
            <div style={styles.trackListNumber}>{(index + 1).toString().padStart(2, '0')}</div>
            <div style={styles.trackListInfo}>
              <div style={styles.trackListTitle}>{track.title}</div>
              <div style={styles.trackListArtist}>{track.artist}</div>
            </div>
            <div style={styles.trackListDuration}>{formatTime(track.duration)}</div>
          </div>
        ))}
      </div>
    </div>
  );
});

// ==================== ENHANCED TEXT EDITOR ====================
const TextEditor = memo(() => {
  const [content, setContent] = useState(() => {
    return localStorage.getItem('neon-text-editor') || `# Welcome to NEON Editor

A powerful text editor with markdown support and auto-save.

## Features
- Real-time character and line counting
- Auto-save to localStorage
- Syntax highlighting support
- Clean, distraction-free interface

## Start Writing
Your work is automatically saved as you type...`;
  });

  const [stats, setStats] = useState({ lines: 0, words: 0, chars: 0 });

  useEffect(() => {
    const lines = content.split('\n').length;
    const words = content.trim() === '' ? 0 : content.trim().split(/\s+/).length;
    const chars = content.length;
    setStats({ lines, words, chars });
  }, [content]);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('neon-text-editor', content);
    }, 500);

    return () => clearTimeout(timer);
  }, [content]);

  return (
    <div style={styles.textEditor}>
      <div style={styles.editorToolbar}>
        <div style={styles.editorToolbarLeft}>
          <button style={styles.editorBtn}>
            <Download size={16} />
            <span>Export</span>
          </button>
          <button style={styles.editorBtn}>
            <Upload size={16} />
            <span>Import</span>
          </button>
          <button style={styles.editorBtn}>
            <RefreshCw size={16} />
            <span>Clear</span>
          </button>
        </div>
        <div style={styles.editorStats}>
          <span>{stats.lines} lines</span>
          <span>•</span>
          <span>{stats.words} words</span>
          <span>•</span>
          <span>{stats.chars} chars</span>
        </div>
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={styles.editorTextarea}
        spellCheck={false}
        placeholder="Start typing..."
      />
    </div>
  );
});

// ==================== ENHANCED FILE MANAGER ====================
const FileManager = memo(() => {
  const [currentPath, setCurrentPath] = useState('/home/user');
  const [searchQuery, setSearchQuery] = useState('');

  const files = [
    { name: 'Documents', type: 'folder', size: '-', modified: '2024-01-15', icon: Folder },
    { name: 'Pictures', type: 'folder', size: '-', modified: '2024-01-14', icon: Image },
    { name: 'Projects', type: 'folder', size: '-', modified: '2024-01-20', icon: Code },
    { name: 'Music', type: 'folder', size: '-', modified: '2024-01-18', icon: Music },
    { name: 'README.md', type: 'file', size: '2.4 KB', modified: '2024-01-20', icon: FileText },
    { name: 'config.json', type: 'file', size: '1.1 KB', modified: '2024-01-19', icon: Settings },
    { name: 'profile.jpg', type: 'file', size: '856 KB', modified: '2024-01-17', icon: Image },
    { name: 'script.js', type: 'file', size: '4.2 KB', modified: '2024-01-16', icon: Code }
  ];

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.fileManager}>
      <div style={styles.fileToolbar}>
        <div style={styles.fileToolbarLeft}>
          <button style={styles.fileBtn}>
            <ChevronRight size={16} style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button style={styles.fileBtn}>
            <ChevronRight size={16} />
          </button>
          <button style={styles.fileBtn}>
            <RefreshCw size={16} />
          </button>
        </div>
        <div style={styles.filePath}>
          <Folder size={14} />
          <span>{currentPath}</span>
        </div>
        <div style={styles.fileSearch}>
          <Search size={16} />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.fileSearchInput}
          />
        </div>
      </div>

      <div style={styles.fileGrid}>
        {filteredFiles.map((file, i) => (
          <div key={i} style={styles.fileCard}>
            <div style={{
              ...styles.fileIcon,
              background: file.type === 'folder'
                ? 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)'
                : 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)'
            }}>
              <file.icon size={32} color="#fff" />
            </div>
            <div style={styles.fileName}>{file.name}</div>
            <div style={styles.fileDetails}>
              <span>{file.size}</span>
              <span>•</span>
              <span>{file.modified}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

// ==================== ENHANCED SETTINGS APP ====================
const SettingsApp = memo(() => {
  const { state, dispatch } = useSystem();

  return (
    <div style={styles.settings}>
      <h1 style={styles.settingsTitle}>
        <Settings size={28} style={{ marginRight: 12 }} />
        System Settings
      </h1>

      <div style={styles.settingsGrid}>
        <div style={styles.settingsCard}>
          <h2 style={styles.settingsCardTitle}>
            <Palette size={20} />
            Appearance
          </h2>

          <div style={styles.settingItem}>
            <label style={styles.settingLabel}>Wallpaper Theme</label>
            <div style={styles.wallpaperGrid}>
              {Object.entries(WALLPAPERS).map(([key, wallpaper]) => (
                <button
                  key={key}
                  onClick={() => dispatch({ type: ACTIONS.SET_WALLPAPER, payload: key })}
                  style={{
                    ...styles.wallpaperBtn,
                    background: wallpaper.gradient,
                    border: state.wallpaper === key ? '3px solid #8b5cf6' : '3px solid transparent',
                    boxShadow: state.wallpaper === key ? '0 0 20px rgba(139, 92, 246, 0.5)' : 'none'
                  }}
                  title={wallpaper.name}
                >
                  <span style={styles.wallpaperName}>{wallpaper.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={styles.settingItem}>
            <label style={styles.settingLabel}>Display Brightness</label>
            <div style={styles.sliderContainer}>
              <Zap size={16} color="#888" />
              <input
                type="range"
                min="20"
                max="100"
                value={state.brightness}
                onChange={(e) => dispatch({ type: ACTIONS.SET_BRIGHTNESS, payload: parseInt(e.target.value) })}
                style={styles.slider}
              />
              <span style={styles.sliderValue}>{state.brightness}%</span>
            </div>
          </div>
        </div>

        <div style={styles.settingsCard}>
          <h2 style={styles.settingsCardTitle}>
            <Cpu size={20} />
            System Information
          </h2>

          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Operating System</span>
              <span style={styles.infoValue}>NEON OS v2.0</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Kernel Version</span>
              <span style={styles.infoValue}>React 18.2.0</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Architecture</span>
              <span style={styles.infoValue}>Browser/JavaScript</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Display Resolution</span>
              <span style={styles.infoValue}>{window.innerWidth} × {window.innerHeight}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>CPU Cores</span>
              <span style={styles.infoValue}>{navigator.hardwareConcurrency || 'N/A'}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.infoLabel}>Memory</span>
              <span style={styles.infoValue}>{navigator.deviceMemory || '?'} GB</span>
            </div>
          </div>
        </div>

        <div style={styles.settingsCard}>
          <h2 style={styles.settingsCardTitle}>
            <Activity size={20} />
            Performance
          </h2>

          <div style={styles.performanceGrid}>
            <div style={styles.performanceItem}>
              <div style={styles.performanceLabel}>
                <Cpu size={16} />
                <span>CPU Usage</span>
              </div>
              <div style={styles.performanceBar}>
                <div style={{
                  ...styles.performanceFill,
                  width: `${state.systemStats.cpu}%`,
                  background: 'linear-gradient(90deg, #8b5cf6, #6366f1)'
                }} />
              </div>
              <span style={styles.performanceValue}>{state.systemStats.cpu}%</span>
            </div>

            <div style={styles.performanceItem}>
              <div style={styles.performanceLabel}>
                <Activity size={16} />
                <span>RAM Usage</span>
              </div>
              <div style={styles.performanceBar}>
                <div style={{
                  ...styles.performanceFill,
                  width: `${state.systemStats.ram}%`,
                  background: 'linear-gradient(90deg, #3b82f6, #06b6d4)'
                }} />
              </div>
              <span style={styles.performanceValue}>{state.systemStats.ram}%</span>
            </div>

            <div style={styles.performanceItem}>
              <div style={styles.performanceLabel}>
                <Globe size={16} />
                <span>Network</span>
              </div>
              <div style={styles.performanceBar}>
                <div style={{
                  ...styles.performanceFill,
                  width: `${state.systemStats.network}%`,
                  background: 'linear-gradient(90deg, #10b981, #34d399)'
                }} />
              </div>
              <span style={styles.performanceValue}>{state.systemStats.network}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

// ==================== ENHANCED BOOT SCREEN ====================
const BootScreen = memo(({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const bootSequence = [
      { text: 'INITIALIZING NEON OS v2.0...', delay: 200 },
      { text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', delay: 100 },
      { text: '[✓] Loading core modules', delay: 300 },
      { text: '[✓] Mounting filesystem', delay: 250 },
      { text: '[✓] Initializing React Fiber', delay: 300 },
      { text: '[✓] Starting GPU acceleration', delay: 350 },
      { text: '[✓] Loading window manager', delay: 250 },
      { text: '[✓] Initializing system services', delay: 300 },
      { text: '[✓] Applying quantum theme engine', delay: 250 },
      { text: '[✓] Establishing neural network', delay: 300 },
      { text: '', delay: 200 },
      { text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', delay: 100 },
      { text: '✓ BOOT SEQUENCE COMPLETE', delay: 500 },
      { text: '', delay: 300 }
    ];

    let currentIndex = 0;
    let currentProgress = 0;

    const runSequence = () => {
      if (currentIndex < bootSequence.length) {
        const item = bootSequence[currentIndex];

        setTimeout(() => {
          setLines(prev => [...prev, item.text]);
          currentProgress += (100 / bootSequence.length);
          setProgress(currentProgress);
          currentIndex++;
          runSequence();
        }, item.delay);
      } else {
        setTimeout(onComplete, 800);
      }
    };

    runSequence();
  }, [onComplete]);

  return (
    <div style={styles.bootScreen}>
      <div style={styles.bootContent}>
        <div style={styles.bootLogo}>
          <div style={styles.bootLogoText}>NEON OS</div>
          <div style={styles.bootLogoSubtext}>QUANTUM CORE</div>
        </div>

        <div style={styles.bootTerminal}>
          {lines.map((line, i) => (
            <div
              key={i}
              style={{
                ...styles.bootLine,
                animation: 'fadeIn 0.3s ease-out',
                animationDelay: `${i * 0.05}s`
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div style={styles.bootProgressContainer}>
          <div style={styles.bootProgressBar}>
            <div
              style={{
                ...styles.bootProgressFill,
                width: `${progress}%`
              }}
            />
          </div>
          <div style={styles.bootProgressText}>{Math.round(progress)}%</div>
        </div>
      </div>
    </div>
  );
});

// ==================== ENHANCED TASKBAR ====================
const Taskbar = memo(() => {
  const { state, dispatch } = useSystem();
  const [time, setTime] = useState(new Date());
  const [showQuickSettings, setShowQuickSettings] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());

      // Update system stats
      dispatch({
        type: ACTIONS.UPDATE_SYSTEM_STATS,
        payload: {
          cpu: Math.floor(Math.random() * 20) + 40,
          ram: Math.floor(Math.random() * 15) + 55,
          time: new Date().toLocaleTimeString()
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [dispatch]);

  const appIcons = [
    { id: 'terminal', icon: TerminalIcon, title: 'Terminal', Component: Terminal, defaultSize: { width: 700, height: 500 }, color: '#8b5cf6' },
    { id: 'music', icon: Music, title: 'Music Player', Component: MusicPlayer, defaultSize: { width: 450, height: 700 }, color: '#ec4899' },
    { id: 'editor', icon: FileText, title: 'Text Editor', Component: TextEditor, defaultSize: { width: 800, height: 600 }, color: '#3b82f6' },
    { id: 'files', icon: Folder, title: 'File Manager', Component: FileManager, defaultSize: { width: 750, height: 550 }, color: '#06b6d4' },
    { id: 'settings', icon: Settings, title: 'Settings', Component: SettingsApp, defaultSize: { width: 900, height: 650 }, color: '#10b981' }
  ];

  const openApp = (app) => {
    dispatch({
      type: ACTIONS.OPEN_APP,
      payload: {
        id: app.id,
        icon: app.icon,
        title: app.title,
        Component: app.Component,
        defaultSize: app.defaultSize,
        color: app.color
      }
    });

    dispatch({
      type: ACTIONS.ADD_NOTIFICATION,
      payload: {
        title: 'Application Launched',
        message: `${app.title} is now running`,
        icon: '🚀'
      }
    });
  };

  return (
    <>
      <div style={styles.taskbar}>
        <div style={styles.taskbarLeft}>
          <div style={styles.taskbarLogo}>
            <Zap size={20} />
            <span>NEON</span>
          </div>

          <div style={styles.taskbarDivider} />

          <div style={styles.taskbarApps}>
            {appIcons.map(app => (
              <button
                key={app.id}
                onClick={() => openApp(app)}
                style={styles.taskbarBtn}
                title={app.title}
                onMouseEnter={(e) => {
                  e.target.style.background = `${app.color}22`;
                  e.target.style.borderColor = app.color;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.target.style.borderColor = 'transparent';
                }}
              >
                <app.icon size={20} />
              </button>
            ))}
          </div>
        </div>

        <div style={styles.taskbarCenter}>
          {state.apps.filter(app => app.minimized).map(app => (
            <button
              key={app.id}
              onClick={() => {
                dispatch({ type: ACTIONS.FOCUS_APP, payload: app.id });
                dispatch({
                  type: ACTIONS.MINIMIZE_APP,
                  payload: app.id
                });
              }}
              style={{
                ...styles.minimizedApp,
                borderColor: app.color
              }}
            >
              <app.icon size={16} />
              <span>{app.title}</span>
            </button>
          ))}
        </div>

        <div style={styles.taskbarRight}>
          <div style={styles.systemTray}>
            <Cpu size={16} />
            <span>{state.systemStats.cpu}%</span>
          </div>

          <div style={styles.systemTray}>
            <Wifi size={16} />
          </div>

          <div
            style={styles.systemTray}
            onClick={() => setShowQuickSettings(!showQuickSettings)}
          >
            <Volume2 size={16} />
            <span>{state.volume}%</span>
          </div>

          <div style={styles.taskbarClock}>
            <Clock size={16} />
            <div style={styles.clockText}>
              <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <span style={{ fontSize: 10, opacity: 0.6 }}>
                {time.toLocaleDateString([], { month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>

          <button
            style={{
              ...styles.taskbarBtn,
              background: 'linear-gradient(135deg, #8b5cf6, #6366f1)'
            }}
            onClick={() => setShowQuickSettings(!showQuickSettings)}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      {showQuickSettings && (
        <div style={styles.quickSettings}>
          <div style={styles.quickSettingsHeader}>
            <h3>Quick Settings</h3>
            <button onClick={() => setShowQuickSettings(false)} style={styles.quickSettingsClose}>
              <X size={16} />
            </button>
          </div>

          <div style={styles.quickSettingsGrid}>
            <button style={styles.quickSettingsTile}>
              <Wifi size={24} />
              <span>WiFi</span>
            </button>
            <button style={styles.quickSettingsTile}>
              <Volume2 size={24} />
              <span>Sound</span>
            </button>
            <button style={styles.quickSettingsTile}>
              <Battery size={24} />
              <span>Battery</span>
            </button>
            <button style={styles.quickSettingsTile}>
              <Zap size={24} />
              <span>Performance</span>
            </button>
          </div>

          <div style={styles.quickSettingsSliders}>
            <div style={styles.quickSettingsSlider}>
              <div style={styles.quickSettingsSliderLabel}>
                <Volume2 size={16} />
                <span>Volume</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={state.volume}
                onChange={(e) => dispatch({ type: ACTIONS.SET_VOLUME, payload: parseInt(e.target.value) })}
                style={styles.slider}
              />
            </div>

            <div style={styles.quickSettingsSlider}>
              <div style={styles.quickSettingsSliderLabel}>
                <Zap size={16} />
                <span>Brightness</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={state.brightness}
                onChange={(e) => dispatch({ type: ACTIONS.SET_BRIGHTNESS, payload: parseInt(e.target.value) })}
                style={styles.slider}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
});

// ==================== ENHANCED DESKTOP ====================
const Desktop = memo(() => {
  const { state } = useSystem();
  const glitchState = useAdvancedGlitch(true, 'low');
  const currentWallpaper = WALLPAPERS[state.wallpaper];

  return (
    <div style={{
      ...styles.desktop,
      background: currentWallpaper.gradient,
      filter: glitchState.isGlitching
        ? `hue-rotate(${glitchState.hueRotate}deg) brightness(1.2)`
        : `brightness(${state.brightness / 100})`,
      transition: 'filter 0.1s'
    }}>
      {currentWallpaper.overlay && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: currentWallpaper.overlay,
          pointerEvents: 'none',
          zIndex: 1
        }} />
      )}

      <ParticleBackground wallpaper={currentWallpaper} />

      {currentWallpaper.grid && (
        <div style={styles.gridOverlay} />
      )}

      {currentWallpaper.sun && (
        <div style={styles.synthwaveSun} />
      )}

      <div style={styles.desktopOverlay} />

      {state.apps.map(app => (
        <Window key={app.id} app={app}>
          <app.Component />
        </Window>
      ))}

      <NotificationCenter />
      <Taskbar />
    </div>
  );
});

// ==================== MAIN APP ====================
const NEONOS = () => {
  const [state, dispatch] = useReducer(systemReducer, initialState);

  const handleBootComplete = useCallback(() => {
    dispatch({ type: ACTIONS.BOOT_COMPLETE });

    // Welcome notification
    setTimeout(() => {
      dispatch({
        type: ACTIONS.ADD_NOTIFICATION,
        payload: {
          title: 'Welcome to NEON OS',
          message: 'Your quantum-powered operating system is ready',
          icon: '⚡'
        }
      });
    }, 500);
  }, []);

  if (!state.booted) {
    return <BootScreen onComplete={handleBootComplete} />;
  }

  return (
    <SystemContext.Provider value={{ state, dispatch }}>
      <Desktop />
    </SystemContext.Provider>
  );
};

// ==================== STYLES ====================
const styles = {
  desktop: {
    width: '100vw',
    height: '100vh',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace"
  },

  desktopOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
    pointerEvents: 'none',
    zIndex: 2
  },

  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
      linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px',
    pointerEvents: 'none',
    zIndex: 1
  },

  synthwaveSun: {
    position: 'absolute',
    bottom: '20%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '300px',
    height: '150px',
    background: 'linear-gradient(180deg, #ff6b6b 0%, #f97316 50%, #fbbf24 100%)',
    borderRadius: '150px 150px 0 0',
    boxShadow: '0 0 100px rgba(251, 191, 36, 0.5)',
    pointerEvents: 'none',
    zIndex: 1
  },

  // WINDOW STYLES
  titleBar: {
    height: 48,
    background: 'rgba(15, 15, 25, 0.95)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 16px',
    cursor: 'move',
    userSelect: 'none',
    transition: 'background 0.3s'
  },

  titleBarLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 12
  },

  titleBarText: {
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: '0.5px'
  },

  windowControls: {
    display: 'flex',
    gap: 10
  },

  controlBtn: {
    width: 32,
    height: 32,
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#aaa',
    borderRadius: 6,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
    backdropFilter: 'blur(10px)'
  },

  windowContent: {
    flex: 1,
    overflow: 'auto',
    background: 'rgba(10, 10, 20, 0.6)',
    position: 'relative'
  },

  resizeHandle: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    cursor: 'se-resize',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    padding: 4
  },

  resizeIndicator: {
    width: 12,
    height: 12,
    borderRight: '2px solid rgba(139, 92, 246, 0.3)',
    borderBottom: '2px solid rgba(139, 92, 246, 0.3)'
  },

  // TERMINAL STYLES
  terminal: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'rgba(5, 5, 15, 0.95)',
    padding: 20,
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
  },

  terminalOutput: {
    flex: 1,
    overflowY: 'auto',
    marginBottom: 16,
    color: '#e5e7eb',
    lineHeight: 1.6
  },

  terminalLine: {
    marginBottom: 6,
    fontSize: 13,
    fontFamily: "'JetBrains Mono', monospace",
    whiteSpace: 'pre-wrap'
  },

  terminalInputContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    borderTop: '1px solid rgba(139, 92, 246, 0.2)'
  },

  terminalPrompt: {
    color: '#8b5cf6',
    fontSize: 16,
    fontWeight: 'bold'
  },

  terminalInput: {
    flex: 1,
    background: 'transparent',
    outline: 'none',
    color: '#e5e7eb',
    fontSize: 14,
    fontFamily: "'JetBrains Mono', monospace",
    caretColor: '#8b5cf6'
  },

  terminalCursor: {
    color: '#8b5cf6',
    animation: 'blink 1s infinite'
  },

  // MUSIC PLAYER STYLES
  musicPlayer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 32,
    gap: 24,
    overflowY: 'auto'
  },

  albumArtContainer: {
    position: 'relative',
    width: 220,
    height: 220,
    marginBottom: 16
  },

  albumArt: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
    transition: 'transform 0.05s linear',
    border: '4px solid rgba(0, 0, 0, 0.5)'
  },

  albumCenter: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)'
  },

  albumGlow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '240px',
    height: '240px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
    filter: 'blur(20px)',
    pointerEvents: 'none',
    zIndex: -1
  },

  visualizer: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    height: 60,
    width: '100%',
    marginBottom: 8
  },

  visualizerBar: {
    width: 4,
    minHeight: 4,
    background: 'linear-gradient(180deg, #8b5cf6 0%, #6366f1 100%)',
    borderRadius: 2,
    transition: 'height 0.1s ease-out',
    animation: 'pulse 0.5s ease-in-out infinite alternate'
  },

  trackInfo: {
    textAlign: 'center',
    marginBottom: 8,
    width: '100%'
  },

  trackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 6,
    letterSpacing: '0.5px'
  },

  trackArtist: {
    fontSize: 14,
    color: '#888',
    letterSpacing: '0.5px'
  },

  progressContainer: {
    width: '100%',
    padding: '12px 0',
    cursor: 'pointer'
  },

  progressBar: {
    position: 'relative',
    width: '100%',
    height: 6,
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'visible'
  },

  progressFill: {
    height: '100%',
    borderRadius: 3,
    transition: 'width 0.1s linear',
    boxShadow: '0 0 10px currentColor'
  },

  progressThumb: {
    position: 'absolute',
    top: '50%',
    transform: 'translate(-50%, -50%)',
    width: 14,
    height: 14,
    borderRadius: '50%',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
    transition: 'left 0.1s linear'
  },

  timeDisplay: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 12,
    color: '#666',
    fontFamily: "'JetBrains Mono', monospace",
    marginTop: 8
  },

  playerControls: {
    display: 'flex',
    gap: 20,
    alignItems: 'center',
    marginTop: 16
  },

  playerBtn: {
    width: 48,
    height: 48,
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#fff',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: 16,
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },

  playerBtnMain: {
    width: 64,
    height: 64,
    color: '#fff',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: 24,
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 30px rgba(139, 92, 246, 0.5)',
    border: '2px solid rgba(255, 255, 255, 0.2)'
  },

  volumeControl: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    marginTop: 12,
    padding: '16px 0',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)'
  },

  volumeBtn: {
    width: 36,
    height: 36,
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#888',
    borderRadius: 6,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s'
  },

  volumeSlider: {
    flex: 1,
    height: 6,
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    outline: 'none',
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none'
  },

  volumeText: {
    fontSize: 12,
    color: '#666',
    minWidth: 40,
    textAlign: 'right',
    fontFamily: "'JetBrains Mono', monospace"
  },

  trackList: {
    width: '100%',
    marginTop: 24,
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: 24
  },

  trackListHeader: {
    fontSize: 14,
    fontWeight: 600,
    color: '#888',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },

  trackListItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    borderRadius: 8,
    cursor: 'pointer',
    transition: 'all 0.2s',
    marginBottom: 6
  },

  trackListNumber: {
    fontSize: 14,
    color: '#666',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 'bold',
    minWidth: 28
  },

  trackListInfo: {
    flex: 1
  },

  trackListTitle: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 2
  },

  trackListArtist: {
    fontSize: 12,
    color: '#666'
  },

  trackListDuration: {
    fontSize: 12,
    color: '#666',
    fontFamily: "'JetBrains Mono', monospace"
  },

  // TEXT EDITOR STYLES
  textEditor: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'rgba(5, 5, 15, 0.95)'
  },

  editorToolbar: {
    height: 48,
    background: 'rgba(10, 10, 20, 0.95)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 16px'
  },

  editorToolbarLeft: {
    display: 'flex',
    gap: 8
  },

  editorBtn: {
    padding: '8px 16px',
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#aaa',
    fontSize: 13,
    cursor: 'pointer',
    borderRadius: 6,
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: "'JetBrains Mono', monospace"
  },

  editorStats: {
    display: 'flex',
    gap: 12,
    fontSize: 12,
    color: '#666',
    fontFamily: "'JetBrains Mono', monospace"
  },

  editorTextarea: {
    flex: 1,
    background: 'rgba(5, 5, 15, 0.95)',
    outline: 'none',
    color: '#e5e7eb',
    padding: 24,
    fontSize: 14,
    fontFamily: "'JetBrains Mono', monospace",
    lineHeight: 1.8,
    resize: 'none',
    caretColor: '#8b5cf6'
  },

  // FILE MANAGER STYLES
  fileManager: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: 'rgba(5, 5, 15, 0.95)'
  },

  fileToolbar: {
    height: 56,
    background: 'rgba(10, 10, 20, 0.95)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    alignItems: 'center',
    padding: '0 16px',
    gap: 16
  },

  fileToolbarLeft: {
    display: 'flex',
    gap: 8
  },

  fileBtn: {
    width: 36,
    height: 36,
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#aaa',
    fontSize: 13,
    cursor: 'pointer',
    borderRadius: 6,
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  filePath: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    fontSize: 13,
    color: '#888',
    fontFamily: "'JetBrains Mono', monospace"
  },

  fileSearch: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '8px 12px',
    borderRadius: 6,
    minWidth: 240
  },

  fileSearchInput: {
    flex: 1,
    background: 'transparent',
    outline: 'none',
    color: '#fff',
    fontSize: 13,
    fontFamily: "'JetBrains Mono', monospace"
  },

  fileGrid: {
    flex: 1,
    overflowY: 'auto',
    padding: 24,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
    gap: 16,
    alignContent: 'start'
  },

  fileCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12
  },

  fileIcon: {
    width: 64,
    height: 64,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },

  fileName: {
    fontSize: 13,
    color: '#fff',
    textAlign: 'center',
    wordBreak: 'break-word',
    width: '100%'
  },

  fileDetails: {
    fontSize: 11,
    color: '#666',
    display: 'flex',
    gap: 6,
    fontFamily: "'JetBrains Mono', monospace"
  },

  // SETTINGS STYLES
  settings: {
    height: '100%',
    overflowY: 'auto',
    padding: 32,
    background: 'rgba(5, 5, 15, 0.95)'
  },

  settingsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 32,
    display: 'flex',
    alignItems: 'center'
  },

  settingsGrid: {
    display: 'grid',
    gap: 24
  },

  settingsCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 24
  },

  settingsCardTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: '#fff',
    marginBottom: 24,
    display: 'flex',
    alignItems: 'center',
    gap: 12
  },

  settingItem: {
    marginBottom: 24
  },

  settingLabel: {
    display: 'block',
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
    fontWeight: 500
  },

  wallpaperGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: 12
  },

  wallpaperBtn: {
    height: 80,
    borderRadius: 12,
    cursor: 'pointer',
    fontSize: 11,
    color: '#fff',
    fontWeight: 600,
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    padding: 12,
    transition: 'all 0.2s',
    position: 'relative',
    overflow: 'hidden'
  },

  wallpaperName: {
    position: 'relative',
    zIndex: 1,
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
    fontSize: 10,
    textAlign: 'center'
  },

  sliderContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 12
  }
  }
export default NEONOS;