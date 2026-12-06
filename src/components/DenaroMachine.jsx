import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './DenaroMachine.css';

// Endpoint pubblico live con CORS aperto (Access-Control-Allow-Origin: *)
const TELEMETRY_URL = 'https://agents.grivetto.eu/operai.json';

// Refresh automatico della telemetria flotta (60 secondi)
const REFRESH_INTERVAL_MS = 60 * 1000;

const NODE_ORDER = ['andromeda', 'mc2', 'omarchy', 'nuvola', 'marcodg1'];
const WORKER_ORDER = ['hermes', 'a0', 'dsh', 'agy'];
const WORKER_ICONS = { hermes: '⚡', a0: '🤖', dsh: '🛠', agy: '🧬' };

const FALLBACK_TELEMETRY = {
    generated_at_iso: null,
    durata_s: 2.4,
    nodi: {
        andromeda: { ok: true, ruolo: 'regia', nota: 'regia di Sergio — macchina di comando', operai: {} },
        mc2: {
            ok: true,
            operai: {
                hermes: { up: true, dettaglio: 'unit utente hermes-gateway: active' },
                a0: { up: true, dettaglio: 'container running · http 200' },
                dsh: { up: true, dettaglio: 'active · http 401' },
                agy: { up: true, dettaglio: 'unit utente antigravity-cli-daemon: active' }
            }
        },
        omarchy: {
            ok: true,
            operai: {
                hermes: { up: true, dettaglio: 'unit utente hermes-gateway: active' },
                a0: { up: true, dettaglio: 'container running · http 302' },
                dsh: { up: true, dettaglio: 'active · http 401' },
                agy: { up: true, dettaglio: 'unit utente antigravity-cli-daemon: active' }
            }
        },
        nuvola: {
            ok: true,
            operai: {
                hermes: { up: true, dettaglio: 'unit utente hermes-gateway: active' },
                a0: { up: true, dettaglio: 'container running · http 302' },
                agy: { up: true, dettaglio: 'unit utente antigravity-cli-daemon: active' }
            }
        },
        marcodg1: {
            ok: true,
            operai: {
                hermes: { up: true, dettaglio: 'unit utente hermes-gateway: active' },
                a0: { up: true, dettaglio: 'container running · http 302' },
                agy: { up: true, dettaglio: 'unit utente antigravity-cli-daemon: active' }
            }
        }
    },
    riepilogo: {
        su: 13,
        giu: 1,
        ignoti: 0,
        attesi: 14,
        per_strumento: {
            hermes: { su: 4, giu: 0 },
            a0: { su: 4, giu: 0 },
            dsh: { su: 2, giu: 0 },
            agy: { su: 3, giu: 1 }
        }
    }
};

const PREVIEW_SITES = [
    {
        id: 'cyberdesk',
        label: "Biondo's LAB",
        domain: 'web.grivetto.eu',
        path: '',
        url: 'https://web.grivetto.eu/'
    },
    {
        id: 'lab',
        label: 'Lab Telemetria',
        domain: 'web.grivetto.eu',
        path: 'lab.html',
        url: 'https://web.grivetto.eu/lab.html'
    },
    {
        id: 'eurobet',
        label: 'Eurobet EV',
        domain: 'eurobet.grivetto.eu',
        path: '',
        url: 'https://eurobet.grivetto.eu/'
    }
];

const ECOSYSTEM_LINKS = [
    { label: 'web.grivetto.eu', descKey: 'epCyberdesk', url: 'https://web.grivetto.eu/', access: 'public' },
    { label: 'web.grivetto.eu/lab.html', descKey: 'epLab', url: 'https://web.grivetto.eu/lab.html', access: 'public' },
    { label: 'eurobet.grivetto.eu', descKey: 'epEurobet', url: 'https://eurobet.grivetto.eu/', access: 'public' },
    { label: 'agents.grivetto.eu/operai.json', descKey: 'epFeed', url: 'https://agents.grivetto.eu/operai.json', access: 'public' },
    { label: 'denaro.grivetto.eu/dashboard', descKey: 'epDashboard', url: 'https://denaro.grivetto.eu/dashboard', access: 'otp' },
    { label: 'denaro.grivetto.eu/sala', descKey: 'epSala', url: 'https://denaro.grivetto.eu/sala', access: 'otp' },
    { label: 'cabina.grivetto.eu', descKey: 'epCabina', url: 'https://cabina.grivetto.eu/', access: 'otp' },
    { label: 'hermes-wall.grivetto.eu', descKey: 'epHermes', url: 'https://hermes-wall.grivetto.eu/', access: 'otp' }
];

const BOOT_LOGS = [
    { type: 'system', text: "[SYSTEM] Money & Biondo's LAB Cyberdesk — bootstrap" },
    { type: 'zero_oom', text: '[MONEY] Pipeline: OKX EEA -> dati.py -> ricerca/ -> cancello.py' },
    { type: 'neon_sniper', text: '[GATE] 8 binding criteria active | zero look-ahead | real fees' },
    { type: 'micro_spread', text: '[FLEET] Probing https://agents.grivetto.eu/operai.json ...' }
];

const INSPECTORS = [
    {
        key: 'gate',
        icon: '🚦',
        badge: 'cancello.py',
        color: 'sol',
        label: {
            it: 'Cancello 8 Criteri',
            en: '8-Criteria Gate',
            es: 'Puerta 8 Criterios',
            th: 'เกณฑ์คัดกรอง 8 ข้อ'
        },
        logs: [
            '[CANCELLO] Criteri 1-4: N>=30, IC90 bootstrap >0, t>1.65 (Newey-West), PF>1.20',
            '[CANCELLO] Criteri 5-8: DD<=25%, copertura pedaggio >=3x, >=10 EUR/anno, block-indep.',
            '[CANCELLO] Verdetto vincolante: promosso / archiviato / insufficiente (nessuna eccezione)'
        ]
    },
    {
        key: 'costs',
        icon: '💶',
        badge: 'costi.py',
        color: 'ada',
        label: {
            it: 'Costi OKX EEA',
            en: 'OKX EEA Fees',
            es: 'Costes OKX EEA',
            th: 'ต้นทุน OKX EEA'
        },
        logs: [
            '[COSTI] okx_eea_spot: maker 0.20% + taker 0.35% = 0.550% giro misto',
            '[COSTI] okx_eea_swap_lv1 (acctLv 2): 0.02% + 0.05% = 0.070% (-7.86x pedaggio)',
            '[COSTI] verifica_freschezza(): fail-closed se tariffa > 90 giorni o non verificata'
        ]
    },
    {
        key: 'risk',
        icon: '🛡️',
        badge: 'rischio.py',
        color: 'btc',
        label: {
            it: 'Rischio & Ledger',
            en: 'Risk & Ledger',
            es: 'Riesgo y Ledger',
            th: 'ความเสี่ยง & บัญชี'
        },
        logs: [
            '[RISCHIO] fattore_vol_target(sigma20) + stop ATR + sizing Kelly/R pre-trade fail-closed',
            '[RISCHIO] Governatore drawdown di portafoglio + kill-switch sequenziale in 6 passi',
            '[LEDGER] contabilita.py: append-only FIFO + riconciliazione saldi e DD mark-to-market'
        ]
    },
    {
        key: 'probe',
        icon: '📡',
        badge: 'LIVE JSON',
        color: 'crash',
        label: {
            it: 'Sonda operai.json',
            en: 'Probe operai.json',
            es: 'Sonda operai.json',
            th: 'ตรวจสอบ operai.json'
        },
        isProbe: true
    }
];

const NODE_ROLES = {
    it: {
        andromeda: 'Regia di comando',
        mc2: 'Orchestratore Linux',
        omarchy: 'Nodo operativo',
        nuvola: 'Nodo cloud VPS',
        marcodg1: 'Nodo remoto'
    },
    en: {
        andromeda: 'Control workstation',
        mc2: 'Linux orchestrator',
        omarchy: 'Operational node',
        nuvola: 'Cloud VPS node',
        marcodg1: 'Remote node'
    },
    es: {
        andromeda: 'Estación de mando',
        mc2: 'Orquestador Linux',
        omarchy: 'Nodo operativo',
        nuvola: 'Nodo cloud VPS',
        marcodg1: 'Nodo remoto'
    },
    th: {
        andromeda: 'เครื่องควบคุมหลัก',
        mc2: 'โหนดหลัก Linux',
        omarchy: 'โหนดปฏิบัติการ',
        nuvola: 'โหนดคลาวด์ VPS',
        marcodg1: 'โหนดระยะไกล'
    }
};

const UI_COPY = {
    it: {
        versionTag: 'Python Quant · OKX EEA',
        liveSync: 'OPERAI.JSON LIVE',
        standbySync: 'TELEMETRIA CACHED',
        updatedAt: 'Sync',
        openCyberdesk: "Apri Biondo's LAB",
        openLab: 'Telemetria Agenti',
        openEurobet: 'Eurobet EV Paper',
        kpiNodes: 'Nodi Flotta',
        kpiNodesSub: 'andromeda · mc2 · omarchy · nuvola · marcodg1',
        kpiWorkers: 'Operai Attivi',
        kpiWorkersSub: 'Hermes · Agent Zero · DSH · Antigravity',
        kpiGate: 'Cancello Money',
        kpiGateVal: '8 CRITERI',
        kpiGateSub: 'Walk-forward no look-ahead, costi reali & PBO',
        kpiStatus: 'Stato Cyberdesk',
        statusLive: 'LINK STABILE',
        statusDegraded: 'PARZIALE',
        statusCached: 'CACHED',
        probePrefix: 'Sonda',
        refreshBtn: 'Aggiorna operai.json',
        streamBadge: 'LIVE STREAM',
        nodesTitle: 'Flotta Distribuita (5 Nodi · operai.json)',
        webAppTitle: "Cyberdesk Live — Biondo's LAB",
        webAppSubtitle: 'Anteprima interattiva degli endpoint pubblici *.grivetto.eu',
        ecosystemTitle: 'URL di Lavoro & Accessi (*.grivetto.eu)',
        publicBadge: 'PUBBLICO',
        otpBadge: 'ACCESS OTP',
        epCyberdesk: 'Cyberdesk principale',
        epLab: 'Telemetria estesa',
        epEurobet: 'Scanner EV paper',
        epFeed: 'Feed JSON CORS aperto',
        epDashboard: 'Dashboard sistema',
        epSala: 'Sala operativa',
        epCabina: 'Kitchen lab',
        epHermes: 'Wall tmux 4 gateway',
        inspectTitle: 'Ispeziona Architettura Money & Flotta',
        inspectHint: 'Seleziona un modulo per leggere specifiche o rilanciare la sonda live',
        tabConsole: 'Console & Core',
        tabWebApp: 'Live Web',
        tabNodes: 'Nodi (5)',
        regiaTag: 'REGIA'
    },
    en: {
        versionTag: 'Python Quant · OKX EEA',
        liveSync: 'OPERAI.JSON LIVE',
        standbySync: 'CACHED TELEMETRY',
        updatedAt: 'Sync',
        openCyberdesk: "Open Biondo's LAB",
        openLab: 'Agent Telemetry',
        openEurobet: 'Eurobet EV Paper',
        kpiNodes: 'Fleet Nodes',
        kpiNodesSub: 'andromeda · mc2 · omarchy · nuvola · marcodg1',
        kpiWorkers: 'Active Workers',
        kpiWorkersSub: 'Hermes · Agent Zero · DSH · Antigravity',
        kpiGate: 'Money Gate',
        kpiGateVal: '8 CRITERIA',
        kpiGateSub: 'Walk-forward zero look-ahead, real fees & PBO',
        kpiStatus: 'Cyberdesk Link',
        statusLive: 'LINK STABLE',
        statusDegraded: 'PARTIAL',
        statusCached: 'CACHED',
        probePrefix: 'Probe',
        refreshBtn: 'Refresh operai.json',
        streamBadge: 'LIVE STREAM',
        nodesTitle: 'Distributed Fleet (5 Nodes · operai.json)',
        webAppTitle: "Live Cyberdesk — Biondo's LAB",
        webAppSubtitle: 'Interactive preview of public *.grivetto.eu endpoints',
        ecosystemTitle: 'Working URLs & Access (*.grivetto.eu)',
        publicBadge: 'PUBLIC',
        otpBadge: 'ACCESS OTP',
        epCyberdesk: 'Main cyberdesk hub',
        epLab: 'Extended telemetry',
        epEurobet: 'Paper EV scanner',
        epFeed: 'Open-CORS JSON feed',
        epDashboard: 'System dashboard',
        epSala: 'Operations room',
        epCabina: 'Kitchen lab',
        epHermes: '4-gateway tmux wall',
        inspectTitle: 'Inspect Money Architecture & Fleet',
        inspectHint: 'Pick a module to inspect specifications or re-probe live telemetry',
        tabConsole: 'Console & Core',
        tabWebApp: 'Live Web',
        tabNodes: 'Nodes (5)',
        regiaTag: 'CONTROL'
    },
    es: {
        versionTag: 'Python Quant · OKX EEA',
        liveSync: 'OPERAI.JSON EN VIVO',
        standbySync: 'TELEMETRÍA EN CACHÉ',
        updatedAt: 'Sync',
        openCyberdesk: "Abrir Biondo's LAB",
        openLab: 'Telemetría Agentes',
        openEurobet: 'Eurobet EV Paper',
        kpiNodes: 'Nodos Flota',
        kpiNodesSub: 'andromeda · mc2 · omarchy · nuvola · marcodg1',
        kpiWorkers: 'Agentes Activos',
        kpiWorkersSub: 'Hermes · Agent Zero · DSH · Antigravity',
        kpiGate: 'Puerta Money',
        kpiGateVal: '8 CRITERIOS',
        kpiGateSub: 'Walk-forward sin look-ahead, costes reales y PBO',
        kpiStatus: 'Estado Cyberdesk',
        statusLive: 'ENLACE ESTABLE',
        statusDegraded: 'PARCIAL',
        statusCached: 'CACHÉ',
        probePrefix: 'Sonda',
        refreshBtn: 'Actualizar operai.json',
        streamBadge: 'EN VIVO',
        nodesTitle: 'Flota Distribuida (5 Nodos · operai.json)',
        webAppTitle: "Cyberdesk en Vivo — Biondo's LAB",
        webAppSubtitle: 'Vista previa interactiva de los endpoints *.grivetto.eu',
        ecosystemTitle: 'URLs de Trabajo y Accesos (*.grivetto.eu)',
        publicBadge: 'PÚBLICO',
        otpBadge: 'ACCESS OTP',
        epCyberdesk: 'Cyberdesk principal',
        epLab: 'Telemetría completa',
        epEurobet: 'Escáner EV paper',
        epFeed: 'Feed JSON CORS abierto',
        epDashboard: 'Panel del sistema',
        epSala: 'Sala operativa',
        epCabina: 'Kitchen lab',
        epHermes: 'Muro tmux 4 gateway',
        inspectTitle: 'Inspeccionar Arquitectura Money y Flota',
        inspectHint: 'Elige un módulo para ver especificaciones o sondear la telemetría',
        tabConsole: 'Consola & Core',
        tabWebApp: 'Web en Vivo',
        tabNodes: 'Nodos (5)',
        regiaTag: 'MANDO'
    },
    th: {
        versionTag: 'Python Quant · OKX EEA',
        liveSync: 'OPERAI.JSON สด',
        standbySync: 'ข้อมูลแคช',
        updatedAt: 'ซิงค์',
        openCyberdesk: "เปิด Biondo's LAB",
        openLab: 'เทเลเมทรีเอเจนต์',
        openEurobet: 'Eurobet EV Paper',
        kpiNodes: 'โหนดในระบบ',
        kpiNodesSub: 'andromeda · mc2 · omarchy · nuvola · marcodg1',
        kpiWorkers: 'เอเจนต์ทำงาน',
        kpiWorkersSub: 'Hermes · Agent Zero · DSH · Antigravity',
        kpiGate: 'เกณฑ์คัดกรอง Money',
        kpiGateVal: '8 เกณฑ์',
        kpiGateSub: 'Walk-forward ไร้ look-ahead ต้นทุนจริง และ PBO',
        kpiStatus: 'สถานะ Cyberdesk',
        statusLive: 'เชื่อมต่อปกติ',
        statusDegraded: 'บางส่วน',
        statusCached: 'แคช',
        probePrefix: 'โพรบ',
        refreshBtn: 'อัปเดต operai.json',
        streamBadge: 'สตรีมสด',
        nodesTitle: 'เครือข่ายโหนด (5 โหนด · operai.json)',
        webAppTitle: "Cyberdesk สด — Biondo's LAB",
        webAppSubtitle: 'พรีวิวแบบโต้ตอบของระบบจริงบน *.grivetto.eu',
        ecosystemTitle: 'URL ใช้งานจริงและการเข้าถึง (*.grivetto.eu)',
        publicBadge: 'สาธารณะ',
        otpBadge: 'ACCESS OTP',
        epCyberdesk: 'ศูนย์ควบคุมหลัก',
        epLab: 'เทเลเมทรีแบบละเอียด',
        epEurobet: 'สแกนเนอร์ EV ทดลอง',
        epFeed: 'ฟีด JSON เปิด CORS',
        epDashboard: 'แดชบอร์ดระบบ',
        epSala: 'ห้องปฏิบัติการ',
        epCabina: 'Kitchen lab',
        epHermes: 'วอลล์ tmux 4 เกตเวย์',
        inspectTitle: 'ตรวจสอบสถาปัตยกรรม Money และโหนด',
        inspectHint: 'เลือกโมดูลเพื่อดูรายละเอียดหรือดึงข้อมูลสดจาก operai.json',
        tabConsole: 'คอนโซล',
        tabWebApp: 'เว็บสด',
        tabNodes: 'โหนด (5)',
        regiaTag: 'ควบคุม'
    }
};

function parseLogEntry(text) {
    const match = text.match(/^\[([^\]]+)\]\s*(.*)$/);
    if (!match) {
        return { tag: 'LOG', body: text };
    }
    return { tag: match[1], body: match[2] };
}

export default function DenaroMachine() {
    const { t, language } = useLanguage();
    const copy = UI_COPY[language] || UI_COPY.en;
    const roles = NODE_ROLES[language] || NODE_ROLES.en;

    const [logs, setLogs] = useState([]);
    const [telemetry, setTelemetry] = useState(FALLBACK_TELEMETRY);
    const [liveOk, setLiveOk] = useState(false);
    const [busy, setBusy] = useState(false);
    const [lastUpdate, setLastUpdate] = useState(null);
    const [activeInspectorKey, setActiveInspectorKey] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [activePreviewId, setActivePreviewId] = useState('cyberdesk');
    const [iframeInteractive, setIframeInteractive] = useState(false);
    const [mobileTab, setMobileTab] = useState('console'); // 'console' | 'webapp' | 'nodes'
    const bodyRef = useRef(null);

    const activePreview = PREVIEW_SITES.find((s) => s.id === activePreviewId) || PREVIEW_SITES[0];

    const fetchLiveTelemetry = useCallback((verbose = false) => {
        setIsRefreshing(true);
        fetch(TELEMETRY_URL, { cache: 'no-store' })
            .then((res) => (res.ok ? res.json() : Promise.reject(`HTTP ${res.status}`)))
            .then((data) => {
                if (!data || !data.nodi) {
                    throw new Error('Invalid operai.json payload');
                }
                setTelemetry(data);
                setLiveOk(true);
                const ts = data.generated_at_iso ? new Date(data.generated_at_iso) : new Date();
                setLastUpdate(ts);

                const su = data.riepilogo?.su ?? 0;
                const attesi = data.riepilogo?.attesi ?? 0;
                const durata = typeof data.durata_s === 'number' ? `${data.durata_s.toFixed(1)}s` : '--';
                const timeStr = ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

                const newLogs = [
                    {
                        type: 'system',
                        text: `[OPERAI.JSON] Sync OK — ${su}/${attesi} operativi | probe ${durata} [${timeStr}]`
                    }
                ];

                if (verbose) {
                    const perTool = data.riepilogo?.per_strumento || {};
                    const toolSummary = WORKER_ORDER
                        .filter((k) => perTool[k])
                        .map((k) => `${k}:${perTool[k].su}/${perTool[k].su + perTool[k].giu}`)
                        .join(' · ');
                    if (toolSummary) {
                        newLogs.push({ type: 'zero_oom', text: `[FLEET] ${toolSummary}` });
                    }
                    Object.entries(data.nodi).forEach(([nodeId, blk]) => {
                        const ops = Object.entries(blk?.operai || {})
                            .map(([k, v]) => `${k}=${v?.up ? 'UP' : 'DOWN'}`)
                            .join(' ');
                        newLogs.push({
                            type: blk?.ok === false ? 'watchdog' : 'neon_sniper',
                            text: `[${nodeId.toUpperCase()}] ${blk?.ok === false ? 'OFFLINE' : 'ONLINE'}${ops ? ` | ${ops}` : blk?.ruolo ? ` | ${blk.ruolo}` : ''}`
                        });
                    });
                }

                setLogs((prev) => prev.slice(-40).concat(newLogs));
            })
            .catch((err) => {
                console.warn('MoneyCockpit: live operai.json fetch failed, using cached snapshot.', err);
                setLiveOk(false);
                setLogs((prev) => prev.slice(-40).concat([
                    { type: 'watchdog', text: `[TELEMETRY] operai.json unreachable (${String(err)}), showing cached topology` }
                ]));
            })
            .finally(() => {
                setTimeout(() => setIsRefreshing(false), 450);
            });
    }, []);

    // Boot log sequence + initial live fetch
    useEffect(() => {
        let idx = 0;
        const timer = setInterval(() => {
            if (idx < BOOT_LOGS.length) {
                const entry = BOOT_LOGS[idx];
                setLogs((prev) => prev.concat([entry]));
                idx++;
            } else {
                clearInterval(timer);
                fetchLiveTelemetry(false);
            }
        }, 180);
        return () => clearInterval(timer);
    }, [fetchLiveTelemetry]);

    // Periodic refresh every 60s
    useEffect(() => {
        const interval = setInterval(() => fetchLiveTelemetry(false), REFRESH_INTERVAL_MS);
        return () => clearInterval(interval);
    }, [fetchLiveTelemetry]);

    // Auto-scroll terminal
    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
        }
    }, [logs]);

    function runInspector(item) {
        if (busy) return;
        setActiveInspectorKey(item.key);
        if (item.isProbe) {
            fetchLiveTelemetry(true);
            setTimeout(() => setActiveInspectorKey(null), 700);
            return;
        }
        setBusy(true);
        let idx = 0;
        const logType = item.key === 'gate' ? 'zero_oom' : item.key === 'costs' ? 'micro_spread' : 'neon_sniper';
        const timer = setInterval(() => {
            if (idx < item.logs.length) {
                const entry = { type: logType, text: item.logs[idx] };
                setLogs((prev) => prev.slice(-40).concat([entry]));
                idx++;
            } else {
                clearInterval(timer);
                setBusy(false);
                setTimeout(() => setActiveInspectorKey(null), 500);
            }
        }, 260);
    }

    // Derived live metrics from operai.json
    const nodiMap = telemetry?.nodi || FALLBACK_TELEMETRY.nodi;
    const orderedNodeKeys = [
        ...NODE_ORDER.filter((id) => id in nodiMap),
        ...Object.keys(nodiMap).filter((id) => !NODE_ORDER.includes(id))
    ];
    const nodesTotal = orderedNodeKeys.length;
    const nodesUp = orderedNodeKeys.filter((id) => nodiMap[id]?.ok !== false).length;

    const workersUp = telemetry?.riepilogo?.su ?? 13;
    const workersTotal = telemetry?.riepilogo?.attesi ?? 14;
    const workersPct = workersTotal > 0 ? Math.round((workersUp / workersTotal) * 100) : 0;
    const probeSec = typeof telemetry?.durata_s === 'number' ? telemetry.durata_s.toFixed(1) : '2.4';

    const statusHeadline = !liveOk
        ? copy.statusCached
        : workersUp === workersTotal
            ? copy.statusLive
            : copy.statusDegraded;

    const badge = t('denaro_machine', 'badge') || 'Money & Cyberdesk';
    const title = t('denaro_machine', 'title') || "Money & Biondo's LAB";
    const subtitle = t('denaro_machine', 'subtitle');

    return (
        <section className="dm-section" id="money">
            <span id="denaro" style={{ position: 'absolute', top: 0 }} aria-hidden="true" />
            <div className="dm-ambient-glow dm-glow-cyan" aria-hidden="true"></div>
            <div className="dm-ambient-glow dm-glow-emerald" aria-hidden="true"></div>

            <div className="dm-container">
                <div className="dm-showcase-shell">

                    {/* --- Header --- */}
                    <div className="dm-header">
                        <div className="dm-eyebrow-row">
                            <span className="dm-badge">
                                <span className="dm-badge-dot"></span>
                                {badge}
                            </span>

                            <div className={'dm-telemetry-pill' + (liveOk ? ' is-live' : '')}>
                                <span className="dm-live-dot"></span>
                                <span>
                                    {liveOk ? copy.liveSync : copy.standbySync}
                                    {lastUpdate ? ` • ${copy.updatedAt} ${lastUpdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}
                                </span>
                                <button
                                    type="button"
                                    className={'dm-sync-btn' + (isRefreshing ? ' is-spinning' : '')}
                                    onClick={() => fetchLiveTelemetry(true)}
                                    title={copy.refreshBtn}
                                    aria-label={copy.refreshBtn}
                                >
                                    ↻
                                </button>
                            </div>
                        </div>

                        <div className="dm-title-row">
                            <h2 className="dm-title">
                                <span className="dm-title-main">{title}</span>
                                <span className="dm-version-pill">{copy.versionTag}</span>
                            </h2>
                        </div>

                        <p className="dm-subtitle">{subtitle}</p>

                        <div className="dm-header-actions">
                            <a
                                href="https://web.grivetto.eu/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dm-action-btn dm-action-primary"
                            >
                                <span className="dm-action-led"></span>
                                <span>{copy.openCyberdesk}</span>
                                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 13L13 7M13 7H8M13 7V12" />
                                </svg>
                            </a>

                            <a
                                href="https://web.grivetto.eu/lab.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dm-action-btn dm-action-secondary"
                            >
                                <span>📡</span>
                                <span>{copy.openLab}</span>
                            </a>

                            <a
                                href="https://eurobet.grivetto.eu/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="dm-action-btn dm-action-secondary"
                            >
                                <span>🎯</span>
                                <span>{copy.openEurobet}</span>
                            </a>
                        </div>
                    </div>

                    {/* --- Real KPI Metrics Grid (powered by operai.json) --- */}
                    <div className="dm-stats">
                        {/* 1. Fleet Nodes */}
                        <div className="dm-stat dm-stat-profit">
                            <div className="dm-stat-head">
                                <span className="dm-stat-label">{copy.kpiNodes}</span>
                                <span className="dm-stat-icon dm-icon-emerald" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                                        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                                        <line x1="6" y1="6" x2="6.01" y2="6"></line>
                                        <line x1="6" y1="18" x2="6.01" y2="18"></line>
                                    </svg>
                                </span>
                            </div>
                            <div className="dm-stat-value-row">
                                <span className="dm-stat-value dm-green">{nodesUp}/{nodesTotal}</span>
                                <span className="dm-capital-pill">Tailscale Mesh</span>
                            </div>
                            <span className="dm-stat-caption">{copy.kpiNodesSub}</span>
                        </div>

                        {/* 2. Active Workers */}
                        <div className="dm-stat dm-stat-winrate">
                            <div className="dm-stat-head">
                                <span className="dm-stat-label">{copy.kpiWorkers}</span>
                                <span className="dm-stat-icon dm-icon-purple" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                                    </svg>
                                </span>
                            </div>
                            <div className="dm-stat-value-row">
                                <span className="dm-stat-value">{workersUp}/{workersTotal}</span>
                                <div className="dm-progress-track" aria-hidden="true">
                                    <div
                                        className="dm-progress-fill"
                                        style={{ width: `${Math.min(100, Math.max(10, workersPct))}%` }}
                                    ></div>
                                </div>
                            </div>
                            <span className="dm-stat-caption">{copy.kpiWorkersSub}</span>
                        </div>

                        {/* 3. Money Quantitative Gate */}
                        <div className="dm-stat dm-stat-trades">
                            <div className="dm-stat-head">
                                <span className="dm-stat-label">{copy.kpiGate}</span>
                                <span className="dm-stat-icon dm-icon-cyan" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                    </svg>
                                </span>
                            </div>
                            <div className="dm-stat-value-row">
                                <span className="dm-stat-value">{copy.kpiGateVal}</span>
                                <span className="dm-micro-tag">OKX EEA</span>
                            </div>
                            <span className="dm-stat-caption">{copy.kpiGateSub}</span>
                        </div>

                        {/* 4. Cyberdesk Link Status */}
                        <div className="dm-stat dm-stat-health">
                            <div className="dm-stat-head">
                                <span className="dm-stat-label">{copy.kpiStatus}</span>
                                <span className="dm-stat-icon dm-icon-emerald" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <path d="M12 6v6l4 2"></path>
                                    </svg>
                                </span>
                            </div>
                            <div className="dm-stat-value-row">
                                <span className="dm-stat-value dm-status-val dm-green">
                                    <span className={'dm-led' + (liveOk ? '' : ' dm-led-warn')}></span>
                                    {statusHeadline}
                                </span>
                            </div>
                            <span className="dm-stat-caption">
                                {copy.probePrefix} {probeSec}s · agents.grivetto.eu
                            </span>
                        </div>
                    </div>

                    {/* --- Mobile Cockpit View Switcher (visible only <= 768px) --- */}
                    <div className="dm-mobile-switcher" role="tablist" aria-label="Money Cockpit Views">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mobileTab === 'console'}
                            className={'dm-switch-tab' + (mobileTab === 'console' ? ' is-active' : '')}
                            onClick={() => setMobileTab('console')}
                        >
                            <span>⚡</span>
                            <span>{copy.tabConsole}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mobileTab === 'webapp'}
                            className={'dm-switch-tab' + (mobileTab === 'webapp' ? ' is-active' : '')}
                            onClick={() => setMobileTab('webapp')}
                        >
                            <span>🌐</span>
                            <span>{copy.tabWebApp}</span>
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mobileTab === 'nodes'}
                            className={'dm-switch-tab' + (mobileTab === 'nodes' ? ' is-active' : '')}
                            onClick={() => setMobileTab('nodes')}
                        >
                            <span>🖧</span>
                            <span>{copy.tabNodes}</span>
                        </button>
                    </div>

                    {/* --- Unified Cockpit --- */}
                    <div className={`dm-cockpit-grid dm-mobile-view-${mobileTab}`}>

                        {/* LEFT COLUMN: Live Multi-App Browser + Working URLs Directory */}
                        <div className="dm-cockpit-col dm-cockpit-left">
                            <div className="dm-panel-header">
                                <span className="dm-panel-title">
                                    <span className="dm-panel-dot"></span>
                                    {copy.webAppTitle}
                                </span>
                                <span className="dm-panel-sub">{copy.webAppSubtitle}</span>
                            </div>

                            <div className="dm-preview-tabs" role="tablist" aria-label="Live endpoints preview">
                                {PREVIEW_SITES.map((site) => (
                                    <button
                                        key={site.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={activePreviewId === site.id}
                                        className={'dm-preview-tab' + (activePreviewId === site.id ? ' is-active' : '')}
                                        onClick={() => {
                                            setActivePreviewId(site.id);
                                            setIframeInteractive(false);
                                        }}
                                    >
                                        {site.label}
                                    </button>
                                ))}
                            </div>

                            <div className="dm-webapp-preview">
                                <div className="dm-browser-bar">
                                    <div className="dm-window-dots" aria-hidden="true">
                                        <span className="dm-dot red"></span>
                                        <span className="dm-dot yellow"></span>
                                        <span className="dm-dot green"></span>
                                    </div>

                                    <a
                                        href={activePreview.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="dm-browser-url"
                                        title={activePreview.url}
                                    >
                                        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="dm-lock-icon">
                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                        </svg>
                                        <span className="dm-url-domain">{activePreview.domain}</span>
                                        {activePreview.path && (
                                            <>
                                                <span className="dm-url-divider">/</span>
                                                <span className="dm-url-path">{activePreview.path}</span>
                                            </>
                                        )}
                                    </a>

                                    <div className="dm-browser-actions">
                                        {iframeInteractive && (
                                            <button
                                                type="button"
                                                className="dm-browser-btn dm-unlock-scroll-btn"
                                                onClick={() => setIframeInteractive(false)}
                                            >
                                                <span>✕ Scroll</span>
                                            </button>
                                        )}
                                        <a
                                            href={activePreview.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="dm-browser-btn dm-browser-btn-accent"
                                            title={activePreview.url}
                                        >
                                            <span>↗</span>
                                        </a>
                                    </div>
                                </div>

                                <div className={'dm-iframe-stage' + (iframeInteractive ? ' is-interactive' : '')}>
                                    <iframe
                                        key={activePreview.url}
                                        src={activePreview.url}
                                        className="dm-iframe"
                                        title={activePreview.label}
                                        loading="lazy"
                                    ></iframe>
                                    {!iframeInteractive && (
                                        <div
                                            className="dm-touch-guard"
                                            onClick={() => setIframeInteractive(true)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIframeInteractive(true); }}
                                        >
                                            <span className="dm-touch-guard-pill">
                                                <span>👆</span>
                                                <span>{language === 'it' ? 'Tocca per interagire con la Live App' : language === 'es' ? 'Toca para interactuar con la App' : language === 'th' ? 'แตะเพื่อโต้ตอบกับแอปสด' : 'Tap to interact with Live App'}</span>
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Working URLs & Access Directory */}
                            <div className="dm-endpoints-strip">
                                <div className="dm-panel-header dm-endpoints-head">
                                    <span className="dm-panel-title">
                                        <span className="dm-panel-dot dm-dot-cyan"></span>
                                        {copy.ecosystemTitle}
                                    </span>
                                </div>
                                <div className="dm-endpoints-grid">
                                    {ECOSYSTEM_LINKS.map((ep) => (
                                        <a
                                            key={ep.url}
                                            href={ep.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={'dm-endpoint-item' + (ep.access === 'otp' ? ' is-otp' : '')}
                                        >
                                            <span className="dm-ep-main">
                                                <span className="dm-ep-host">{ep.label}</span>
                                                <span className="dm-ep-desc">{copy[ep.descKey]}</span>
                                            </span>
                                            <span className={'dm-ep-badge ' + (ep.access === 'otp' ? 'is-otp' : 'is-public')}>
                                                {ep.access === 'otp' ? copy.otpBadge : copy.publicBadge}
                                            </span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: 5 Real Fleet Nodes + Money Architecture Inspector + Live Terminal */}
                        <div className="dm-cockpit-col dm-cockpit-right">

                            {/* 1. Real Distributed Nodes (from operai.json) */}
                            <div className="dm-cockpit-block dm-nodes-block">
                                <div className="dm-panel-header">
                                    <span className="dm-panel-title">
                                        <span className="dm-panel-dot dm-dot-cyan"></span>
                                        {copy.nodesTitle}
                                    </span>
                                </div>

                                <div className="dm-nodes-layout dm-nodes-five">
                                    {orderedNodeKeys.map((nodeId) => {
                                        const blk = nodiMap[nodeId] || {};
                                        const isUp = blk.ok !== false;
                                        const ops = blk.operai || {};
                                        const presentOps = WORKER_ORDER.filter((op) => op in ops);
                                        const accentClass = nodeId === 'andromeda'
                                            ? 'dm-node-purple'
                                            : isUp
                                                ? 'dm-node-emerald'
                                                : 'dm-node-cyan';

                                        return (
                                            <div key={nodeId} className={`dm-node ${accentClass}` + (!isUp ? ' dm-node-offline' : '')}>
                                                <div className="dm-node-top">
                                                    <span className={'dm-led' + (!isUp ? ' dm-led-warn' : nodeId === 'andromeda' ? ' dm-purple' : '')}></span>
                                                    <strong>{nodeId.toUpperCase()}</strong>
                                                    <span className={'dm-chip ' + (nodeId === 'andromeda' ? 'dm-chip-purple' : isUp ? 'dm-chip-emerald' : 'dm-chip-cyan')}>
                                                        {nodeId === 'andromeda' ? copy.regiaTag : isUp ? 'ONLINE' : 'OFFLINE'}
                                                    </span>
                                                </div>

                                                <p className="dm-node-role-text">{roles[nodeId] || blk.ruolo || 'Node'}</p>

                                                <div className="dm-worker-chips">
                                                    {presentOps.length > 0 ? (
                                                        presentOps.map((op) => {
                                                            const st = ops[op];
                                                            const opUp = Boolean(st?.up);
                                                            return (
                                                                <span
                                                                    key={op}
                                                                    className={'dm-worker-chip ' + (opUp ? 'is-up' : 'is-down')}
                                                                    title={st?.dettaglio || `${op}: ${opUp ? 'active' : 'inactive'}`}
                                                                >
                                                                    <span>{WORKER_ICONS[op] || '•'}</span>
                                                                    <span>{op}</span>
                                                                </span>
                                                            );
                                                        })
                                                    ) : (
                                                        <span className="dm-worker-chip is-regia">
                                                            <span>🧭</span>
                                                            <span>{blk.ruolo || 'regia'}</span>
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 2. Money Architecture Inspector */}
                            <div className="dm-cockpit-block dm-sim-block">
                                <div className="dm-simulator-strip">
                                    <div className="dm-sim-info">
                                        <span className="dm-sim-title">
                                            <span className="dm-sim-sparkle">✦</span>
                                            {copy.inspectTitle}
                                        </span>
                                        <span className="dm-sim-hint">{copy.inspectHint}</span>
                                    </div>

                                    <div className="dm-events-grid-compact">
                                        {INSPECTORS.map((item) => {
                                            const isRunning = activeInspectorKey === item.key;
                                            return (
                                                <button
                                                    key={item.key}
                                                    type="button"
                                                    className={'dm-btn dm-btn-' + item.color + (isRunning ? ' is-active' : '')}
                                                    onClick={() => runInspector(item)}
                                                    disabled={busy && !item.isProbe}
                                                >
                                                    <span className="dm-btn-left">
                                                        <span className="dm-btn-icon">{item.icon}</span>
                                                        <span className="dm-btn-text">{item.label[language] || item.label.en}</span>
                                                    </span>
                                                    <span className="dm-btn-delta">{item.badge}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* 3. Live Telemetry Terminal */}
                            <div className="dm-cockpit-block dm-terminal-block">
                                <div className="dm-terminal">
                                    <div className="dm-term-bar">
                                        <div className="dm-window-dots" aria-hidden="true">
                                            <span className="dm-dot red"></span>
                                            <span className="dm-dot yellow"></span>
                                            <span className="dm-dot green"></span>
                                        </div>
                                        <span className="dm-term-title">money_cyberdesk.log</span>
                                        <span className="dm-term-stream">
                                            <span className="dm-stream-dot"></span>
                                            {copy.streamBadge}
                                        </span>
                                    </div>

                                    <div className="dm-term-body" ref={bodyRef}>
                                        {logs.map((log, i) => {
                                            const parsed = parseLogEntry(log.text);
                                            return (
                                                <div key={i} className={'dm-log dm-log-' + log.type}>
                                                    <span className="dm-log-idx">{String(i + 1).padStart(2, '0')}</span>
                                                    <span className={'dm-log-tag dm-tag-' + log.type}>{parsed.tag}</span>
                                                    <span className="dm-log-msg">{parsed.body}</span>
                                                </div>
                                            );
                                        })}
                                        <div className="dm-cursor-line">
                                            <span className="dm-prompt">sergio@biondo-lab:~$</span>
                                            <span className="dm-cursor">&#9608;</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}
