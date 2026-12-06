import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Lynx1992Simulator.css';

const DIAL_SEQUENCE = [
    { text: 'USRobotics Courier V.32bis 14400 Fax/Modem · COM1 9600 8N1', delay: 120, cls: 'lynx-dial-dim' },
    { text: 'ATZ', delay: 380, cls: 'lynx-dial-cmd' },
    { text: 'OK', delay: 620, cls: 'lynx-dial-ok' },
    { text: 'ATM1L2S7=60', delay: 860, cls: 'lynx-dial-cmd' },
    { text: 'OK', delay: 1080, cls: 'lynx-dial-ok' },
    { text: 'ATDT 0115641', delay: 1320, cls: 'lynx-dial-cmd' },
    { text: 'DIALING PoP GARR Torino (Politecnico / CSI Piemonte)...', delay: 1620, cls: 'lynx-dial-info' },
    { text: 'CONNECT 9600/ARQ/V32/LAPM/V42BIS', delay: 2220, cls: 'lynx-dial-connect' },
    { text: '', delay: 2380, cls: '' },
    { text: 'SunOS UNIX (garr-to.polito.it) (ttyp2)', delay: 2500, cls: 'lynx-dial-info' },
    { text: 'login: sgrivetto', delay: 2740, cls: 'lynx-dial-cmd' },
    { text: 'Password: ********', delay: 2940, cls: 'lynx-dial-dim' },
    { text: 'Last login: Thu Nov 12 22:14:08 1992 from ttyS1 (9600 bps)', delay: 3120, cls: 'lynx-dial-dim' },
    { text: 'garr-to% lynx http://info.cern.ch/', delay: 3360, cls: 'lynx-dial-cmd' }
];

const HOME_URL = 'http://info.cern.ch/hypertext/WWW/TheProject.html';

const PAGES = {
    'http://info.cern.ch/hypertext/WWW/TheProject.html': {
        title: 'The World Wide Web Project — CERN (1992)',
        host: 'info.cern.ch',
        bytes: 1248,
        blocks: [
            { type: 'heading', text: 'WORLD WIDE WEB (CERN, GENEVA — NOV 1992)' },
            { type: 'text', text: 'The WorldWideWeb (W3) is a wide-area hypermedia information retrieval initiative aiming to give universal access to a large universe of documents.' },
            { type: 'text', text: 'Everything there is online about W3 is linked directly or indirectly to this document. Connected via VT100 dial-up terminal (Lynx 2.0beta, University of Kansas).' },
            { type: 'subheading', text: 'Available Hypertext & Gateway Links:' },
            { type: 'link', label: 'World-Wide Web Servers List (Nov 1992 — 26 servers worldwide)', target: 'http://info.cern.ch/hypertext/DataSources/WWW/Servers.html' },
            { type: 'link', label: 'Rete GARR Italia — Nodi Accademici & Pionieri (1992)', target: 'gopher://garr.cnr.it:70/1/italia-1992' },
            { type: 'link', label: 'Internet Gopher: University of Minnesota (gopher://boombox.micro.umn.edu)', target: 'gopher://boombox.micro.umn.edu:70/' },
            { type: 'link', label: 'Finger: sgrivetto@garr-to.polito.it (.plan & Appunti Torino 1992)', target: 'finger://sgrivetto@garr-to.polito.it' },
            { type: 'link', label: 'Lynx 2.0 Online Help & Keyboard Reference', target: 'lynx://help' }
        ]
    },
    'http://info.cern.ch/hypertext/DataSources/WWW/Servers.html': {
        title: 'W3 Servers — World-Wide Web (Nov 1992)',
        host: 'info.cern.ch',
        bytes: 1584,
        blocks: [
            { type: 'heading', text: 'REGISTERED WORLD-WIDE WEB SERVERS (NOVEMBER 1992)' },
            { type: 'text', text: 'A small list of known HTTP/W3 servers running across universities and physics labs around the world:' },
            { type: 'pre', text:
`  * info.cern.ch               CERN, Geneva, Switzerland (Birthplace of WWW)
  * slacvm.slac.stanford.edu   SLAC, Stanford, California (First US server)
  * nic.nikhef.nl              NIKHEF, Amsterdam, Netherlands
  * www.ncsa.uiuc.edu          NCSA, Urbana-Champaign (Mosaic in progress)
  * vxcrna.cern.ch             VMS/CERN Technical Documentation
  * www.funet.fi               FUNET, Helsinki, Finland
  * sunsite.unc.edu            Univ. of North Carolina Linux/Unix Archive
  * info.desy.de               DESY High Energy Physics, Hamburg` },
            { type: 'text', text: 'Note: In Italy, GARR connects CNR Pisa, Politecnico di Torino, CINECA, INFN and CRS4 (preparing the first Italian HTTP server for 1993).' },
            { type: 'link', label: 'Esplora la Rete GARR Italia (1992)', target: 'gopher://garr.cnr.it:70/1/italia-1992' },
            { type: 'link', label: 'Torna a info.cern.ch (The World Wide Web Project)', target: HOME_URL }
        ]
    },
    'gopher://garr.cnr.it:70/1/italia-1992': {
        title: 'Gopher Menu — Rete GARR Italia (1992)',
        host: 'garr.cnr.it',
        bytes: 1412,
        blocks: [
            { type: 'heading', text: 'RETE GARR — GRUPPO ARMONIZZAZIONE RETI RICERCA (1992)' },
            { type: 'text', text: 'Backbone italiana a 64 kbps – 2 Mbps che interconnette universita, centri di calcolo e laboratori di ricerca al resto di Internet:' },
            { type: 'pre', text:
`  [PISA]     CNUCE-CNR Pisa (cnuce.cnr.it)
             -> Primo pacchetto Internet italiano: 30 Aprile 1986!
  [TORINO]   Politecnico di Torino (polito.it) & CSI Piemonte
             -> Nodo dorsale Nord-Ovest, accesso terminali SunOS/Ultrix
  [BOLOGNA]  CINECA (cineca.it) & INFN-CNAF
             -> Supercalcolo Cray e dorsale accademica nazionale
  [CAGLIARI] CRS4 (crs4.it) — Centro di Ricerca in Sardegna
             -> In preparazione il primo sito Web italiano (1993)
  [GENOVA]   IUnet (iunet.it) — Usenet, UUCP & gateway email` },
            { type: 'link', label: 'Finger: Sergio Grivetto @ Torino (garr-to.polito.it)', target: 'finger://sgrivetto@garr-to.polito.it' },
            { type: 'link', label: 'University of Minnesota Gopher Root', target: 'gopher://boombox.micro.umn.edu:70/' },
            { type: 'link', label: 'Torna al CERN (info.cern.ch)', target: HOME_URL }
        ]
    },
    'gopher://boombox.micro.umn.edu:70/': {
        title: 'Internet Gopher — Univ. of Minnesota (1992)',
        host: 'boombox.micro.umn.edu',
        bytes: 1126,
        blocks: [
            { type: 'heading', text: 'INTERNET GOPHER INFORMATION CLIENT v1.1 (1992)' },
            { type: 'text', text: 'Root Gopher server: boombox.micro.umn.edu (port 70). Before graphical browsers, Gopher menus organized the world of campus and research files.' },
            { type: 'pre', text:
`  1. Information About Gopher/
  2. Computer Information/
  3. Discussion Groups (Usenet comp.os.linux, comp.unix.admin)/
  4. Libraries & Electronic Books (Project Gutenberg)/
  5. Other Gopher and Information Servers in Europe/` },
            { type: 'link', label: 'Veronica — Search Gopherspace Titles (Nov 1992)', target: 'gopher://veronica.scs.unr.edu:70/1/veronica' },
            { type: 'link', label: 'Gateway GARR Italia (gopher://garr.cnr.it)', target: 'gopher://garr.cnr.it:70/1/italia-1992' },
            { type: 'link', label: 'Back to CERN World-Wide Web', target: HOME_URL }
        ]
    },
    'gopher://veronica.scs.unr.edu:70/1/veronica': {
        title: 'Veronica — Search Gopherspace (Nov 1992)',
        host: 'veronica.scs.unr.edu',
        bytes: 980,
        blocks: [
            { type: 'heading', text: 'VERONICA (VERY EASY RODENT-ORIENTED NET-WIDE INDEX)' },
            { type: 'text', text: 'University of Nevada, Reno — Launched November 1992. The very first keyword search engine for Gopher menus across the Internet.' },
            { type: 'pre', text:
`  Query: "linux unix torino"
  Matches found (3):
   > comp.os.linux FAQ v0.98 (Linus Torvalds, Helsinki)
   > GARR-TO Dial-Up & UUCP Node Directory (Torino)
   > RFC 1122 / TCP-IP Host Requirements (IETF)` },
            { type: 'link', label: 'Rete GARR Italia (1992)', target: 'gopher://garr.cnr.it:70/1/italia-1992' },
            { type: 'link', label: 'Torna a info.cern.ch', target: HOME_URL }
        ]
    },
    'finger://sgrivetto@garr-to.polito.it': {
        title: 'Finger sgrivetto@garr-to.polito.it (.plan 1992)',
        host: 'garr-to.polito.it',
        bytes: 1094,
        blocks: [
            { type: 'heading', text: 'FINGER QUERY: sgrivetto@garr-to.polito.it' },
            { type: 'pre', text:
`Login name: sgrivetto            In real life: Sergio Grivetto
Directory:  /home/sgrivetto      Shell: /bin/csh
Location:   Torino, Italia       On since Thu Nov 12 22:14 on ttyS1
Mail:       No unread mail.

Plan (~/.plan):
  System & Network enthusiast based in Turin.
  Working with Unix (SunOS/BSD), Novell NetWare, vi editor,
  9600/14400 bps V.32bis modems and Fidonet BBS (2:334/Torino).
  Exploring this brand-new "World-Wide Web" hypertext from CERN
  via Lynx on a VT100 terminal. One day everyone will be online.` },
            { type: 'link', label: 'Torna al presente -> grivetto.eu (2026)', target: 'action:home' },
            { type: 'link', label: 'Rete GARR Italia (1992)', target: 'gopher://garr.cnr.it:70/1/italia-1992' },
            { type: 'link', label: 'Torna al CERN (info.cern.ch)', target: HOME_URL }
        ]
    },
    'lynx://help': {
        title: 'Lynx 2.0beta — Online Help (1992)',
        host: 'localhost',
        bytes: 890,
        blocks: [
            { type: 'heading', text: 'LYNX 2.0BETA — KEYBOARD & TOUCH COMMANDS' },
            { type: 'pre', text:
`  UP / DOWN (o k / j)   Seleziona link precedente / successivo
  RIGHT / ENTER         Apri il link evidenziato
  LEFT / BACKSPACE / u  Torna alla pagina precedente (History)
  1 .. 9                Salta e apri direttamente il link [n]
  G                     Apri barra "URL to open:"
  M                     Torna alla schermata iniziale (info.cern.ch)
  H o ?                 Mostra questa guida
  Q                     Disconnetti il modem (ATH0 / NO CARRIER)

  Su smartphone: tocca direttamente qualsiasi link [n] sullo schermo
  oppure usa i pulsanti VT100/Lynx sotto il monitor.` },
            { type: 'link', label: 'Torna a info.cern.ch (The World Wide Web Project)', target: HOME_URL },
            { type: 'link', label: 'Apri Finger sgrivetto@garr-to.polito.it', target: 'finger://sgrivetto@garr-to.polito.it' }
        ]
    }
};

const QUICK_URLS = [
    { label: 'CERN WWW', url: HOME_URL },
    { label: 'W3 Servers', url: 'http://info.cern.ch/hypertext/DataSources/WWW/Servers.html' },
    { label: 'GARR Italia', url: 'gopher://garr.cnr.it:70/1/italia-1992' },
    { label: 'Gopher UMN', url: 'gopher://boombox.micro.umn.edu:70/' },
    { label: 'Sergio .plan', url: 'finger://sgrivetto@garr-to.polito.it' }
];

const UI_STRINGS = {
    it: {
        bannerTitle: 'SIMULAZIONE INTERNET 1992 — DIAL-UP 9600 BPS & LYNX 2.0',
        skip: 'Salta dial-up',
        redialAudio: 'Redial + Audio',
        back: 'Indietro',
        prev: 'Su',
        next: 'Giù',
        open: 'Apri',
        go: 'G) URL',
        main: 'M) CERN',
        help: 'H) Guida',
        quit: 'Q) Esci',
        urlPrompt: 'URL to open:',
        goBtn: 'Vai',
        cancelBtn: 'Annulla',
        statusHint: 'Frecce Su/Giù o tocca un link [n] per navigare · Sinistra per tornare indietro.',
        disconnectedTitle: 'NO CARRIER — Connessione terminata (ATH0)',
        reconnect: 'Riconnetti Modem 1992',
        reconnectAudio: 'Riconnetti con Audio Modem',
        backModern: 'Torna a grivetto.eu',
        notFoundPrefix: 'Alert!: Unable to access document (1992 DNS):'
    },
    en: {
        bannerTitle: '1992 INTERNET SIMULATION — 9600 BPS DIAL-UP & LYNX 2.0',
        skip: 'Skip dial-up',
        redialAudio: 'Redial + Audio',
        back: 'Back',
        prev: 'Prev',
        next: 'Next',
        open: 'Open',
        go: 'G) URL',
        main: 'M) CERN',
        help: 'H) Help',
        quit: 'Q) Quit',
        urlPrompt: 'URL to open:',
        goBtn: 'Go',
        cancelBtn: 'Cancel',
        statusHint: 'Arrow keys or tap any [n] link to browse · Left arrow to go back.',
        disconnectedTitle: 'NO CARRIER — Modem Disconnected (ATH0)',
        reconnect: 'Reconnect 1992 Modem',
        reconnectAudio: 'Redial with Modem Sound',
        backModern: 'Back to grivetto.eu',
        notFoundPrefix: 'Alert!: Unable to access document (1992 DNS):'
    },
    es: {
        bannerTitle: 'SIMULACIÓN INTERNET 1992 — MÓDEM 9600 BPS Y LYNX 2.0',
        skip: 'Saltar',
        redialAudio: 'Llamar + Audio',
        back: 'Atrás',
        prev: 'Arriba',
        next: 'Abajo',
        open: 'Abrir',
        go: 'G) URL',
        main: 'M) CERN',
        help: 'H) Ayuda',
        quit: 'Q) Salir',
        urlPrompt: 'URL to open:',
        goBtn: 'Ir',
        cancelBtn: 'Cancelar',
        statusHint: 'Flechas o toca cualquier enlace [n] para navegar · Izquierda para volver.',
        disconnectedTitle: 'NO CARRIER — Conexión terminada (ATH0)',
        reconnect: 'Reconectar Módem 1992',
        reconnectAudio: 'Reconectar con Audio',
        backModern: 'Volver a grivetto.eu',
        notFoundPrefix: 'Alert!: Unable to access document (1992 DNS):'
    },
    th: {
        bannerTitle: 'จำลองอินเทอร์เน็ตปี 1992 — โมเด็ม 9600 BPS และ LYNX 2.0',
        skip: 'ข้าม',
        redialAudio: 'ต่อสาย + เสียง',
        back: 'ย้อนกลับ',
        prev: 'ขึ้น',
        next: 'ลง',
        open: 'เปิด',
        go: 'G) URL',
        main: 'M) CERN',
        help: 'H) ช่วยเหลือ',
        quit: 'Q) ออก',
        urlPrompt: 'URL to open:',
        goBtn: 'ไป',
        cancelBtn: 'ยกเลิก',
        statusHint: 'ใช้ปุ่มลูกศรหรือแตะลิงก์ [n] เพื่อเปิดหน้าเว็บ',
        disconnectedTitle: 'NO CARRIER — ตัดการเชื่อมต่อโมเด็มแล้ว (ATH0)',
        reconnect: 'เชื่อมต่อโมเด็ม 1992 อีกครั้ง',
        reconnectAudio: 'ต่อสายพร้อมเสียงโมเด็ม',
        backModern: 'กลับไปที่ grivetto.eu',
        notFoundPrefix: 'Alert!: Unable to access document (1992 DNS):'
    }
};

// Pure Web Audio API 1992 V.32bis modem handshake synthesizer
function playModemHandshake(audioCtxRef) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (audioCtxRef.current) {
            audioCtxRef.current.close().catch(() => {});
        }
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const now = ctx.currentTime;
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.08, now);
        master.connect(ctx.destination);

        // 1. Italian 425 Hz dial tone (0.0 - 0.38s)
        const dialOsc = ctx.createOscillator();
        const dialGain = ctx.createGain();
        dialOsc.type = 'sine';
        dialOsc.frequency.setValueAtTime(425, now);
        dialGain.gain.setValueAtTime(0.6, now);
        dialGain.gain.setValueAtTime(0.001, now + 0.36);
        dialOsc.connect(dialGain).connect(master);
        dialOsc.start(now);
        dialOsc.stop(now + 0.38);

        // 2. DTMF digits for 0115641 (0.42s - 1.18s)
        const dtmfMap = {
            '0': [941, 1336], '1': [697, 1209], '4': [770, 1209],
            '5': [770, 1336], '6': [770, 1477]
        };
        const digits = '0115641'.split('');
        digits.forEach((d, idx) => {
            const freqs = dtmfMap[d];
            if (!freqs) return;
            const start = now + 0.42 + idx * 0.1;
            const stop = start + 0.065;
            freqs.forEach(freq => {
                const osc = ctx.createOscillator();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, start);
                osc.connect(master);
                osc.start(start);
                osc.stop(stop);
            });
        });

        // 3. 2100 Hz V.25 answer tone (1.28s - 1.65s)
        const ansOsc = ctx.createOscillator();
        ansOsc.type = 'sine';
        ansOsc.frequency.setValueAtTime(2100, now + 1.28);
        ansOsc.connect(master);
        ansOsc.start(now + 1.28);
        ansOsc.stop(now + 1.65);

        // 4. V.32bis FSK/QAM screech + filtered noise burst (1.68s - 2.65s)
        const bufferSize = Math.floor(ctx.sampleRate * 1.0);
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            const t = i / ctx.sampleRate;
            const carrier = Math.sin(2 * Math.PI * (1800 + Math.sin(t * 95) * 450) * t);
            data[i] = (Math.random() * 2 - 1) * 0.55 + carrier * 0.45;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1750, now + 1.68);
        filter.Q.setValueAtTime(1.8, now + 1.68);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.65, now + 1.68);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 2.65);
        noise.connect(filter).connect(noiseGain).connect(master);
        noise.start(now + 1.68);
        noise.stop(now + 2.66);
    } catch {
        // Ignore Web Audio errors on restricted environments
    }
}

const Lynx1992Simulator = ({ onNavigate }) => {
    const { language } = useLanguage();
    const ui = UI_STRINGS[language] || UI_STRINGS.en;

    const [phase, setPhase] = useState('dialing'); // 'dialing' | 'lynx' | 'disconnected'
    const [dialLines, setDialLines] = useState([]);
    const [crtTheme, setCrtTheme] = useState('vga'); // 'vga' | 'green' | 'amber'
    const [currentUrl, setCurrentUrl] = useState(HOME_URL);
    const [historyStack, setHistoryStack] = useState([]);
    const [selectedLinkIdx, setSelectedLinkIdx] = useState(0);
    const [statusMsg, setStatusMsg] = useState('');
    const [isFetching, setIsFetching] = useState(false);
    const [showGoPrompt, setShowGoPrompt] = useState(false);
    const [goInput, setGoInput] = useState('');
    const [secondsOnline, setSecondsOnline] = useState(0);

    const timersRef = useRef([]);
    const audioCtxRef = useRef(null);
    const linkRefs = useRef([]);
    const screenBodyRef = useRef(null);
    const goInputRef = useRef(null);

    const clearAllTimers = useCallback(() => {
        timersRef.current.forEach(id => clearTimeout(id));
        timersRef.current = [];
    }, []);

    const startDialSequence = useCallback((withSound = false) => {
        clearAllTimers();
        setPhase('dialing');
        setDialLines([]);
        setShowGoPrompt(false);
        setSecondsOnline(0);
        setHistoryStack([]);
        setCurrentUrl(HOME_URL);
        setSelectedLinkIdx(0);

        if (withSound) {
            playModemHandshake(audioCtxRef);
        }

        DIAL_SEQUENCE.forEach((step) => {
            const id = setTimeout(() => {
                setDialLines(prev => [...prev, step]);
            }, step.delay);
            timersRef.current.push(id);
        });

        const doneId = setTimeout(() => {
            setPhase('lynx');
            setStatusMsg('HTTP/1.0 200 OK — Read 1248 bytes from info.cern.ch (9600 bps).');
        }, 3750);
        timersRef.current.push(doneId);
    }, [clearAllTimers]);

    useEffect(() => {
        startDialSequence(false);
        return () => {
            clearAllTimers();
            if (audioCtxRef.current) {
                audioCtxRef.current.close().catch(() => {});
            }
        };
    }, [startDialSequence, clearAllTimers]);

    // Connection uptime clock while in Lynx
    useEffect(() => {
        if (phase !== 'lynx') return undefined;
        const interval = setInterval(() => {
            setSecondsOnline(prev => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [phase]);

    const formatClock = (secs) => {
        const m = String(Math.floor(secs / 60)).padStart(2, '0');
        const s = String(secs % 60).padStart(2, '0');
        return `${m}:${s}`;
    };

    const page = PAGES[currentUrl] || PAGES[HOME_URL];
    const pageLinks = page.blocks.filter(b => b.type === 'link');

    const openUrl = useCallback((targetUrl, pushHistory = true) => {
        const trimmed = (targetUrl || '').trim();
        if (!trimmed) return;

        if (trimmed === 'action:home') {
            if (onNavigate) onNavigate('home');
            return;
        }

        // Friendly URL aliases for the G)o prompt
        let resolved = trimmed;
        if (trimmed === 'http://info.cern.ch/' || trimmed === 'info.cern.ch' || trimmed === 'cern') {
            resolved = HOME_URL;
        } else if (trimmed.includes('garr')) {
            resolved = 'gopher://garr.cnr.it:70/1/italia-1992';
        } else if (trimmed.includes('gopher') || trimmed.includes('umn')) {
            resolved = 'gopher://boombox.micro.umn.edu:70/';
        } else if (trimmed.includes('veronica')) {
            resolved = 'gopher://veronica.scs.unr.edu:70/1/veronica';
        } else if (trimmed.includes('grivetto') || trimmed.includes('finger') || trimmed.includes('plan')) {
            resolved = 'finger://sgrivetto@garr-to.polito.it';
        } else if (trimmed.includes('server')) {
            resolved = 'http://info.cern.ch/hypertext/DataSources/WWW/Servers.html';
        } else if (trimmed.includes('help')) {
            resolved = 'lynx://help';
        }

        const nextPage = PAGES[resolved];
        if (!nextPage) {
            setStatusMsg(`${ui.notFoundPrefix} ${trimmed}`);
            return;
        }

        setIsFetching(true);
        setShowGoPrompt(false);
        setStatusMsg(`Looking up ${nextPage.host}... Making connection at 9600 bps...`);

        const t1 = setTimeout(() => {
            if (pushHistory && resolved !== currentUrl) {
                setHistoryStack(prev => [...prev, currentUrl]);
            }
            setCurrentUrl(resolved);
            setSelectedLinkIdx(0);
            setIsFetching(false);
            setStatusMsg(`Read ${nextPage.bytes} bytes from ${nextPage.host} (${resolved})`);
            if (screenBodyRef.current) {
                screenBodyRef.current.scrollTop = 0;
            }
        }, 300);
        timersRef.current.push(t1);
    }, [currentUrl, onNavigate, ui.notFoundPrefix]);

    const goBack = useCallback(() => {
        if (historyStack.length === 0) {
            setStatusMsg('Already at the first document in history.');
            return;
        }
        const prevUrl = historyStack[historyStack.length - 1];
        setHistoryStack(prev => prev.slice(0, -1));
        openUrl(prevUrl, false);
    }, [historyStack, openUrl]);

    const moveSelection = useCallback((delta) => {
        if (pageLinks.length === 0) return;
        setSelectedLinkIdx(prev => {
            const next = (prev + delta + pageLinks.length) % pageLinks.length;
            const targetLink = pageLinks[next];
            if (targetLink) {
                setStatusMsg(`Link [${next + 1}/${pageLinks.length}]: ${targetLink.target}`);
            }
            const el = linkRefs.current[next];
            if (el && el.scrollIntoView) {
                el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            }
            return next;
        });
    }, [pageLinks]);

    const activateSelectedLink = useCallback(() => {
        const link = pageLinks[selectedLinkIdx];
        if (link) {
            openUrl(link.target, true);
        }
    }, [pageLinks, selectedLinkIdx, openUrl]);

    const openGoPrompt = useCallback(() => {
        setGoInput(currentUrl);
        setShowGoPrompt(true);
        setTimeout(() => {
            if (goInputRef.current) {
                goInputRef.current.focus();
                goInputRef.current.select();
            }
        }, 30);
    }, [currentUrl]);

    const handleHangup = useCallback(() => {
        clearAllTimers();
        if (audioCtxRef.current) {
            audioCtxRef.current.close().catch(() => {});
        }
        setShowGoPrompt(false);
        setPhase('disconnected');
    }, [clearAllTimers]);

    // Desktop keyboard shortcuts (Lynx authentic bindings)
    useEffect(() => {
        if (phase !== 'lynx') return undefined;

        const onKeyDown = (e) => {
            if (showGoPrompt) {
                if (e.key === 'Escape') {
                    setShowGoPrompt(false);
                }
                return;
            }
            const tag = document.activeElement?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

            if (e.key === 'ArrowDown' || e.key === 'j') {
                e.preventDefault();
                moveSelection(1);
            } else if (e.key === 'ArrowUp' || e.key === 'k') {
                e.preventDefault();
                moveSelection(-1);
            } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
                if (tag !== 'BUTTON') {
                    e.preventDefault();
                    activateSelectedLink();
                }
            } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'u' || e.key === 'b') {
                e.preventDefault();
                goBack();
            } else if (e.key === 'g' || e.key === 'G') {
                e.preventDefault();
                openGoPrompt();
            } else if (e.key === 'm' || e.key === 'M') {
                e.preventDefault();
                openUrl(HOME_URL, true);
            } else if (e.key === 'h' || e.key === 'H' || e.key === '?') {
                e.preventDefault();
                openUrl('lynx://help', true);
            } else if (e.key === 'q' || e.key === 'Q') {
                e.preventDefault();
                handleHangup();
            } else if (/^[1-9]$/.test(e.key)) {
                const idx = parseInt(e.key, 10) - 1;
                if (pageLinks[idx]) {
                    e.preventDefault();
                    setSelectedLinkIdx(idx);
                    openUrl(pageLinks[idx].target, true);
                }
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [phase, showGoPrompt, moveSelection, activateSelectedLink, goBack, openGoPrompt, openUrl, handleHangup, pageLinks]);

    let linkCounter = 0;

    return (
        <section className="lynx92-wrapper" aria-label="1992 Dial-Up & Lynx Simulation">
            <div className="lynx92-bezel">
                {/* Hardware Monitor Top Bar */}
                <div className="lynx92-hw-bar">
                    <div className="lynx92-hw-title">
                        <span className={`lynx92-led ${phase === 'lynx' ? 'led-on' : phase === 'dialing' ? 'led-blink' : 'led-off'}`} aria-hidden="true" />
                        <span>{ui.bannerTitle}</span>
                    </div>
                    <div className="lynx92-phosphor-switch" role="group" aria-label="CRT Phosphor">
                        <button
                            type="button"
                            className={`lynx92-ph-btn ${crtTheme === 'vga' ? 'active' : ''}`}
                            onClick={() => setCrtTheme('vga')}
                        >
                            VGA
                        </button>
                        <button
                            type="button"
                            className={`lynx92-ph-btn ${crtTheme === 'green' ? 'active' : ''}`}
                            onClick={() => setCrtTheme('green')}
                        >
                            P31
                        </button>
                        <button
                            type="button"
                            className={`lynx92-ph-btn ${crtTheme === 'amber' ? 'active' : ''}`}
                            onClick={() => setCrtTheme('amber')}
                        >
                            Amber
                        </button>
                    </div>
                </div>

                {/* CRT Screen */}
                <div className={`lynx92-crt theme-${crtTheme}`}>
                    {phase === 'dialing' && (
                        <div className="lynx92-dial-screen">
                            <div className="lynx92-dial-log" role="log" aria-live="polite">
                                {dialLines.map((line, i) => (
                                    <div key={i} className={`lynx92-dial-line ${line.cls}`}>
                                        {line.text || '\u00A0'}
                                    </div>
                                ))}
                                <span className="lynx92-cursor" aria-hidden="true">█</span>
                            </div>
                            <div className="lynx92-dial-actions">
                                <button
                                    type="button"
                                    className="lynx92-crt-action-btn"
                                    onClick={() => {
                                        clearAllTimers();
                                        setPhase('lynx');
                                        setStatusMsg('Connected 9600 bps — info.cern.ch');
                                    }}
                                >
                                    {ui.skip} ⏭
                                </button>
                                <button
                                    type="button"
                                    className="lynx92-crt-action-btn"
                                    onClick={() => startDialSequence(true)}
                                >
                                    🔊 {ui.redialAudio}
                                </button>
                            </div>
                        </div>
                    )}

                    {phase === 'lynx' && (
                        <div className="lynx92-browser">
                            {/* Lynx Top Bar */}
                            <div className="lynx92-topbar">
                                <span className="lynx92-topbar-title">{page.title}</span>
                                <span className="lynx92-topbar-meta">
                                    9600 8N1 · {formatClock(secondsOnline)}
                                </span>
                            </div>

                            {/* Inline G)o URL Prompt */}
                            {showGoPrompt && (
                                <form
                                    className="lynx92-go-bar"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        openUrl(goInput, true);
                                    }}
                                >
                                    <label htmlFor="lynx-url-input" className="lynx92-go-label">
                                        {ui.urlPrompt}
                                    </label>
                                    <input
                                        id="lynx-url-input"
                                        ref={goInputRef}
                                        type="text"
                                        className="lynx92-go-input"
                                        value={goInput}
                                        onChange={(e) => setGoInput(e.target.value)}
                                        autoCapitalize="off"
                                        autoCorrect="off"
                                        spellCheck="false"
                                    />
                                    <div className="lynx92-go-btns">
                                        <button type="submit" className="lynx92-go-submit">{ui.goBtn}</button>
                                        <button
                                            type="button"
                                            className="lynx92-go-cancel"
                                            onClick={() => setShowGoPrompt(false)}
                                        >
                                            {ui.cancelBtn}
                                        </button>
                                    </div>
                                    <div className="lynx92-quick-urls">
                                        {QUICK_URLS.map(q => (
                                            <button
                                                key={q.url}
                                                type="button"
                                                className="lynx92-quick-url-chip"
                                                onClick={() => openUrl(q.url, true)}
                                            >
                                                {q.label}
                                            </button>
                                        ))}
                                    </div>
                                </form>
                            )}

                            {/* Document Viewport */}
                            <div className={`lynx92-body ${isFetching ? 'is-fetching' : ''}`} ref={screenBodyRef}>
                                {page.blocks.map((block, idx) => {
                                    if (block.type === 'heading') {
                                        return <div key={idx} className="lynx92-doc-heading">{block.text}</div>;
                                    }
                                    if (block.type === 'subheading') {
                                        return <div key={idx} className="lynx92-doc-subheading">{block.text}</div>;
                                    }
                                    if (block.type === 'pre') {
                                        return <pre key={idx} className="lynx92-doc-pre">{block.text}</pre>;
                                    }
                                    if (block.type === 'link') {
                                        const currentIdx = linkCounter;
                                        linkCounter += 1;
                                        const isSelected = currentIdx === selectedLinkIdx;
                                        return (
                                            <div key={idx} className="lynx92-link-row">
                                                <button
                                                    type="button"
                                                    ref={(el) => { linkRefs.current[currentIdx] = el; }}
                                                    className={`lynx92-link ${isSelected ? 'is-selected' : ''}`}
                                                    onMouseEnter={() => setSelectedLinkIdx(currentIdx)}
                                                    onClick={() => {
                                                        setSelectedLinkIdx(currentIdx);
                                                        openUrl(block.target, true);
                                                    }}
                                                >
                                                    <span className="lynx92-link-num">[{currentIdx + 1}]</span>{' '}
                                                    <span className="lynx92-link-text">{block.label}</span>
                                                </button>
                                            </div>
                                        );
                                    }
                                    return <p key={idx} className="lynx92-doc-p">{block.text}</p>;
                                })}
                            </div>

                            {/* Authentic Lynx 2-line Footer */}
                            <div className="lynx92-status-line" role="status" aria-live="polite">
                                {statusMsg || ui.statusHint}
                            </div>
                            <div className="lynx92-cmd-line">
                                <span><b>H</b>)elp</span>
                                <span><b>G</b>)o</span>
                                <span><b>M</b>)ain</span>
                                <span><b>←</b>)Back</span>
                                <span><b>↑↓</b>)Move</span>
                                <span><b>Q</b>)uit</span>
                            </div>
                        </div>
                    )}

                    {phase === 'disconnected' && (
                        <div className="lynx92-disconnected">
                            <pre className="lynx92-doc-pre">{`garr-to% logout
Connection closed by foreign host.
+++
ATH0
OK
NO CARRIER (Session duration: ${formatClock(secondsOnline)})`}</pre>
                            <p className="lynx92-disc-title">{ui.disconnectedTitle}</p>
                            <div className="lynx92-disc-actions">
                                <button
                                    type="button"
                                    className="lynx92-crt-action-btn"
                                    onClick={() => startDialSequence(false)}
                                >
                                    ☎ {ui.reconnect}
                                </button>
                                <button
                                    type="button"
                                    className="lynx92-crt-action-btn"
                                    onClick={() => startDialSequence(true)}
                                >
                                    🔊 {ui.reconnectAudio}
                                </button>
                                {onNavigate && (
                                    <button
                                        type="button"
                                        className="lynx92-crt-action-btn"
                                        onClick={() => onNavigate('home')}
                                    >
                                        ← {ui.backModern}
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Mobile & Desktop VT100 Touch Control Deck */}
                {phase === 'lynx' && (
                    <div className="lynx92-keypad" aria-label="Lynx Touch Controls">
                        <div className="lynx92-keypad-row lynx92-keypad-nav">
                            <button type="button" className="lynx92-key" onClick={goBack} disabled={historyStack.length === 0}>
                                ◀ {ui.back}
                            </button>
                            <button type="button" className="lynx92-key" onClick={() => moveSelection(-1)}>
                                ▲ {ui.prev}
                            </button>
                            <button type="button" className="lynx92-key" onClick={() => moveSelection(1)}>
                                ▼ {ui.next}
                            </button>
                            <button type="button" className="lynx92-key lynx92-key-primary" onClick={activateSelectedLink}>
                                ⏎ {ui.open}
                            </button>
                        </div>
                        <div className="lynx92-keypad-row lynx92-keypad-cmds">
                            <button type="button" className="lynx92-key" onClick={openGoPrompt}>
                                {ui.go}
                            </button>
                            <button type="button" className="lynx92-key" onClick={() => openUrl(HOME_URL, true)}>
                                {ui.main}
                            </button>
                            <button type="button" className="lynx92-key" onClick={() => openUrl('lynx://help', true)}>
                                {ui.help}
                            </button>
                            <button type="button" className="lynx92-key" onClick={() => startDialSequence(true)}>
                                🔊 {ui.redialAudio}
                            </button>
                            <button type="button" className="lynx92-key lynx92-key-danger" onClick={handleHangup}>
                                {ui.quit}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Lynx1992Simulator;
