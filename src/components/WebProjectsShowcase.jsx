import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import './WebProjectsShowcase.css';

const PROJECTS_DATA = [
    // --- Money & Biondo's LAB Live Ecosystem ---
    {
        id: 'campanella_delivery',
        title: 'Campanella — Delivery',
        icon: '🥙',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://campanella-pizza-kebab-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Web app ordini a domicilio per Pizza Kebab Campanella Torino: 39 pizze in 3 formati, kebab, tacos e KDS cucina',
            en: 'Online delivery ordering web app for Pizza Kebab Campanella Turin: 39 pizzas in 3 sizes, kebab, tacos & kitchen KDS',
            es: 'Web app de pedidos a domicilio para Pizza Kebab Campanella Turín: 39 pizzas en 3 tamaños, kebab, tacos y KDS cocina',
            th: 'เว็บแอปสั่งอาหารเดลิเวอรีสำหรับ Pizza Kebab Campanella ตูริน พิซซ่า 39 หน้า 3 ขนาด เคบับ ทาโก้ และระบบครัว KDS'
        }
    },
    {
        id: 'namaste_india_delivery',
        title: 'Namaste India — Delivery',
        icon: '🛵',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://namaste-india-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Web app ordini a domicilio per Namaste Torino: curry, tandoori, naan, pagamenti e tracking',
            en: 'Online delivery ordering web app for Namaste Turin: curry, tandoori, naan, checkout & tracking',
            es: 'Web app de pedidos a domicilio para Namaste Turín: curry, tandoori, naan, pago y seguimiento',
            th: 'เว็บแอปสั่งอาหารเดลิเวอรีสำหรับ Namaste ตูริน แกง ทันดูรี นาน ชำระเงินและติดตามสถานะ'
        }
    },
    {
        id: 'ortiga_ristorante',
        title: 'Ortiga — Ristorante Pizzeria',
        icon: '🍕',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://ortiga-redesign-631255852704.europe-west8.run.app/',
        featured: true,
        desc: {
            it: 'Pizza d’autore e cucina italiana contemporanea a Torino dal 2020: menù e specialità',
            en: 'Artisanal pizza & contemporary Italian cuisine in Turin since 2020: menu & specialties',
            es: 'Pizza de autor y cocina italiana contemporánea en Turín desde 2020: menú y especialidades',
            th: 'พิซซ่าสูตรพิเศษและอาหารอิตาเลียนร่วมสมัยในตูรินตั้งแต่ปี 2020 เมนูและเมนูซิกเนเจอร์'
        }
    },
    {
        id: 'namaste_ristorante',
        title: 'Namaste Ristorante',
        icon: '🍛',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://namaste-redesign-631255852704.europe-west8.run.app/',
        featured: true,
        desc: {
            it: 'Cucina indiana autentica a Torino dal 2003: ricette di famiglia, forno tandoor e menù',
            en: 'Authentic Indian cuisine in Turin since 2003: family recipes, tandoor oven & digital menu',
            es: 'Cocina india auténtica en Turín desde 2003: recetas familiares, horno tandoor y menú',
            th: 'อาหารอินเดียต้นตำรับในตูรินตั้งแต่ปี 2003 สูตรครอบครัว เตาแทนดูร์ และเมนูดิจิทัล'
        }
    },
    {
        id: 'teoriab',
        title: 'TeoriaB — Quiz Patente',
        icon: '🚗',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://teoriab-631255852704.europe-west8.run.app/',
        featured: true,
        desc: {
            it: 'Simulatore esame teoria patente B: 30 domande in 20′, allenamento per argomento e ripasso errori',
            en: 'Driving license B theory exam simulator: 30 questions in 20′, topic practice & mistake review',
            es: 'Simulador examen teórico permiso B: 30 preguntas en 20′, práctica por temas y repaso de errores',
            th: 'โปรแกรมจำลองสอบทฤษฎีใบขับขี่ B: 30 ข้อใน 20 นาที ฝึกตามหัวข้อและทบทวนข้อผิดพลาด'
        }
    },
    {
        id: 'du_cesari',
        title: 'Dù Cesari — Redesign',
        icon: '🍷',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://ducesari-redesign-1001602950918.europe-west8.run.app/',
        featured: true,
        desc: {
            it: 'Proposta redesign trattoria romana: tre sedi tra Torino e Lissone, menù, chef ed eventi',
            en: 'Roman trattoria redesign proposal: three locations in Turin & Lissone, menu, chef & events',
            es: 'Propuesta redesign trattoria romana: tres sedes en Turín y Lissone, menú, chef y eventos',
            th: 'ดีไซน์ใหม่ร้านอาหารโรมัน สามสาขาในตูรินและลิสโซเน เมนู เชฟ และอีเวนต์'
        }
    },
    {
        id: 'du_cesari_concept',
        title: 'Dù Cesari — Dark & Gold',
        icon: '🍝',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://ducesari-177793533760.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Seconda proposta concept dark & gold per la trattoria romana Dù Cesari (Torino e Lissone)',
            en: 'Second dark & gold concept proposal for Roman trattoria Dù Cesari (Turin & Lissone)',
            es: 'Segunda propuesta concept dark & gold para la trattoria romana Dù Cesari (Turín y Lissone)',
            th: 'แนวคิดดีไซน์โทน Dark & Gold ชุดที่สองสำหรับร้านอาหารโรมัน Dù Cesari'
        }
    },
    {
        id: 'biondos_lab',
        title: "Biondo's LAB (Money)",
        icon: '⚡',
        category: 'ai',
        badge: 'Cyberdesk',
        badgeType: 'cloud',
        url: 'https://web.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Cabina di comando operativa, ecosistema Money e telemetria live della flotta su operai.json',
            en: 'Operational cyberdesk, Money quant ecosystem & live multi-node fleet telemetry via operai.json',
            es: 'Cyberdesk operativo, ecosistema Money y telemetría en vivo de la flota vía operai.json',
            th: 'ศูนย์ควบคุม Cyberdesk ระบบ Money และเทเลเมทรีโหนดแบบเรียลไทม์ผ่าน operai.json'
        }
    },
    // --- AI & Cloud Run ---
    {
        id: 'ottica_ferrari',
        title: 'Ottica Ferrari',
        icon: '👓',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://otticaferrari-demo-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Centro optometrico a Torino dal 1983: analisi visiva e occhiali su misura',
            en: 'Optometry center in Turin since 1983: eye exams & bespoke eyewear',
            es: 'Centro optométrico en Turín desde 1983: análisis visual y gafas a medida',
            th: 'ศูนย์ทัศนมาตรในตูรินตั้งแต่ปี 1983 ตรวจสายตาและแว่นตาเฉพาะบุคคล'
        }
    },
    {
        id: 'farmacia_rinetti',
        title: 'Farmacia Rinetti',
        icon: '🩺',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://farmacia-rinetti-moderno-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Esami strumentali, analisi, prenotazioni e ordini farmaci a Torino',
            en: 'Diagnostics, lab tests, online bookings & pharmacy orders in Turin',
            es: 'Análisis clínicos, pruebas, citas y pedidos de farmacia en Turín',
            th: 'บริการตรวจสุขภาพ ตรวจเลือด จองคิว และสั่งยาออนไลน์ในตูริน'
        }
    },
    {
        id: 'farmacia_lessona',
        title: 'Farmacia Lessona',
        icon: '💊',
        category: 'business',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://farmacia-lessona.ai.studio/',
        featured: true,
        desc: {
            it: 'Servizi sanitari, diagnostica, prevenzione e prenotazioni online',
            en: 'Healthcare services, diagnostics, prevention & online booking',
            es: 'Servicios sanitarios, diagnóstico, prevención y citas online',
            th: 'บริการด้านสุขภาพ การตรวจวินิจฉัย ป้องกันโรค และจองคิวออนไลน์'
        }
    },
    {
        id: 'oscar_calzature',
        title: 'Oscar Calzature',
        icon: '👞',
        category: 'business',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://oscar-calzature.ai.studio/',
        featured: true,
        desc: {
            it: 'Calzature artigianali, scarpe eleganti e comfort quotidiano',
            en: 'Artisanal footwear, classic shoes & everyday comfort boutique',
            es: 'Calzado artesanal, zapatos elegantes y confort diario',
            th: 'ร้านรองเท้างานฝีมือ รองเท้าสุภาพ และความสบายสำหรับทุกวัน'
        }
    },
    {
        id: 'risto_generico_demo',
        title: 'Il Tuo Ristorante (Demo)',
        icon: '🍝',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://risto-generico-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Demo web app ordinazioni ristorante: menù, carrello e consegna',
            en: 'Restaurant ordering web app demo: menu, cart & delivery',
            es: 'Demo web app de pedidos para restaurantes: menú, carrito y envío',
            th: 'เดโมเว็บแอปสั่งอาหารร้านอาหาร เมนู ตะกร้า และการจัดส่ง'
        }
    },
    {
        id: 'risto_generico_personalizza',
        title: 'Ristorante — Personalizza',
        icon: '🎛️',
        category: 'business',
        badge: 'Configurator',
        badgeType: 'cloud',
        url: 'https://risto-generico-1001602950918.europe-west1.run.app/personalizza',
        featured: true,
        desc: {
            it: 'Configuratore live per personalizzare brand, menù e stile del ristorante',
            en: 'Live configurator to customize restaurant brand, menu & style',
            es: 'Configurador en vivo para personalizar marca, menú y estilo',
            th: 'เครื่องมือปรับแต่งแบรนด์ เมนู และสไตล์ร้านอาหารแบบเรียลไทม์'
        }
    },
    {
        id: 'pizza_da_omar',
        title: 'Pizza da Omar',
        icon: '🍕',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://pizza-da-omar-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Ordini online pizza, tegamino e kebab a domicilio a Torino',
            en: 'Online ordering for pizza, tegamino & kebab delivery in Turin',
            es: 'Pedidos online de pizza, tegamino y kebab a domicilio en Turín',
            th: 'สั่งพิซซ่าและเคบับออนไลน์พร้อมบริการจัดส่งในตูริน'
        }
    },
    {
        id: 'grivetto_pages',
        title: 'Grivetto Editorial',
        icon: '🐧',
        category: 'showcase',
        badge: 'CF Pages',
        badgeType: 'cloud',
        url: 'https://grivetto-eu.pages.dev/',
        featured: true,
        desc: {
            it: 'Portfolio editoriale minimalista: infrastrutture, sistemi e frontend',
            en: 'Minimalist editorial portfolio: infrastructure, systems & frontend',
            es: 'Portfolio editorial minimalista: infra, sistemas y frontend',
            th: 'พอร์ตโฟลิโอสไตล์เอดิทอเรียล ระบบ โครงสร้างพื้นฐาน และฟรอนต์เอนด์'
        }
    },
    {
        id: 'eurobet_ev',
        title: 'Eurobet EV Scanner',
        icon: '🎯',
        category: 'ai',
        badge: 'Quant Paper',
        badgeType: 'ai',
        url: 'https://eurobet.grivetto.eu/',
        featured: false,
        desc: {
            it: 'Scanner quantitativo value-bet in paper: quote Eurobet contro riferimento sharp',
            en: 'Paper value-betting quantitative scanner: Eurobet odds vs sharp reference',
            es: 'Escáner cuantitativo value-bet en paper: cuotas Eurobet frente a referencia sharp',
            th: 'สแกนเนอร์เชิงปริมาณ value-bet แบบทดลอง เทียบราคา Eurobet กับอ้างอิง sharp'
        }
    },
    {
        id: 'drpaws',
        title: 'Dr. Paws',
        icon: '🐾',
        category: 'ai',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://gestione-clinica-veterinaria-prenotazioni-244018943158.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Gestionale clinica veterinaria & prenotazioni',
            en: 'Veterinary clinic booking & management app',
            es: 'Gestión clínica veterinaria y citas',
            th: 'ระบบจัดการและจองคิวคลินิกสัตว์แพทย์'
        }
    },
    {
        id: 'dedonato',
        title: 'Bike 2026',
        icon: '🚲',
        category: 'business',
        badge: 'Next.js / Cloud',
        badgeType: 'cloud',
        url: 'https://dedonato-cicli-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Showroom digitale e catalogo bici da corsa 2026',
            en: 'Digital showroom & 2026 race bike catalog',
            es: 'Showroom digital y catálogo ciclista 2026',
            th: 'โชว์รูมจักรยานดิจิทัลและแคตตาล็อกปี 2026'
        }
    },
    {
        id: 'lessenza',
        title: "L'Essenza Salon",
        icon: '💇‍♀️',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://lessenza-salon-1001602950918.europe-west1.run.app/',
        featured: true,
        desc: {
            it: 'Salone di parrucchieri di lusso e prenotazioni online',
            en: 'Luxury hair salon & online booking experience',
            es: 'Salón de peluquería de lujo y reservas online',
            th: 'ซาลอนทำผมระดับหรูและระบบจองคิวออนไลน์'
        }
    },
    {
        id: 'ristoai',
        title: 'RistoAI',
        icon: '👨‍🍳',
        category: 'ai',
        badge: 'AI Suite',
        badgeType: 'ai',
        url: 'https://stalwart-gecko-91ab91.netlify.app/',
        featured: true,
        desc: {
            it: 'Assistente AI per ordini e ristorazione smart',
            en: 'AI assistant for smart restaurant workflows',
            es: 'Asistente de IA para hostelería inteligente',
            th: 'ระบบปัญญาประดิษฐ์สำหรับร้านอาหารอัจฉริยะ'
        }
    },
    {
        id: 'meccanico_ai',
        title: 'Meccanico AI',
        icon: '🤖',
        category: 'ai',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://meccanico.ai.studio/',
        featured: true,
        desc: {
            it: 'Diagnostica predittiva e assistenza officina',
            en: 'Predictive diagnostic assistant for auto repair',
            es: 'Diagnóstico predictivo para talleres mecánicos',
            th: 'ระบบวินิจฉัยและช่วยเหลืองานซ่อมยานยนต์'
        }
    },
    {
        id: 'webagency_ai',
        title: 'WebAgency AI',
        icon: '🌐',
        category: 'ai',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://webagency.ai.studio/',
        featured: true,
        desc: {
            it: 'Studio agenzia web con agenti generativi',
            en: 'Generative web agency workflow studio',
            es: 'Estudio de agencia web con agentes generativos',
            th: 'สตูดิโอเอเจนซีเว็บพร้อมผู้ช่วยปัญญาประดิษฐ์'
        }
    },
    {
        id: 'veterinario_ai',
        title: 'Veterinario AI',
        icon: '🐶',
        category: 'ai',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://veterinario.ai.studio/',
        featured: false,
        desc: {
            it: 'Portale di triage e consulto veterinario AI',
            en: 'AI pet triage and consultation portal',
            es: 'Portal de triaje veterinario asistido por IA',
            th: 'พอร์ทัลตรวจสุขภาพและคำแนะนำสัตว์เลี้ยง'
        }
    },
    {
        id: 'soms',
        title: 'SOMS 1888',
        icon: '🏛️',
        category: 'business',
        badge: 'Archivio',
        badgeType: 'heritage',
        url: 'https://grivetto.github.io/soms/',
        featured: true,
        desc: {
            it: 'Archivio storico Società Operaia di Mutuo Soccorso',
            en: 'Historical archive & society portal',
            es: 'Archivo histórico y portal asociativo',
            th: 'หอจดหมายเหตุประวัติศาสตร์และสมาคม'
        }
    },
    {
        id: 'ballerina',
        title: 'Ballerina',
        icon: '🩰',
        category: 'showcase',
        badge: 'Creative',
        badgeType: 'showcase',
        url: 'https://grivetto.github.io/ballerina/',
        featured: true,
        desc: {
            it: 'Portfolio dinamico danza classica e performativa',
            en: 'Performing arts & classical dance portfolio',
            es: 'Portfolio de danza clásica y artes escénicas',
            th: 'พอร์ตโฟลิโอศิลปะการแสดงและการเต้นบัลเลต์'
        }
    },
    {
        id: 'estetica',
        title: 'Estetica & Beauty',
        icon: '💅',
        category: 'business',
        badge: 'Landing',
        badgeType: 'app',
        url: 'https://grivetto.github.io/estetista/',
        featured: false,
        desc: {
            it: 'Sito vetrina centro benessere e trattamenti estetici',
            en: 'Beauty clinic & wellness center showcase',
            es: 'Portal para centro estético y tratamientos',
            th: 'เว็บไซต์คลินิกเสริมความงามและสุขภาพ'
        }
    },
    {
        id: 'ristorante',
        title: 'Ristorante Gourmet',
        icon: '🍽️',
        category: 'business',
        badge: 'Food',
        badgeType: 'app',
        url: 'https://grivetto.github.io/ristorante/',
        featured: false,
        desc: {
            it: 'Esperienza culinaria, menù digitale e prenotazioni',
            en: 'Culinary experience, digital menu & bookings',
            es: 'Menú digital y experiencia gastronómica',
            th: 'ประสบการณ์อาหาร เมนูดิจิทัล และการจอง'
        }
    },
    {
        id: 'thay',
        title: 'Thay Street Food',
        icon: '🍜',
        category: 'showcase',
        badge: 'Food',
        badgeType: 'showcase',
        url: 'https://grivetto.github.io/thay/',
        featured: false,
        desc: {
            it: 'Portale street food autentico thailandese',
            en: 'Authentic Thai street food web showcase',
            es: 'Showcase de comida callejera tailandesa',
            th: 'เว็บไซต์อาหารริมทางไทยแท้'
        }
    },
    {
        id: 'canarie',
        title: 'Canarie AI',
        icon: '🌴',
        category: 'ai',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://canarie.ai.studio/',
        featured: false,
        desc: {
            it: 'Guida intelligente e itinerari per le Isole Canarie',
            en: 'AI smart guide & itineraries for Canary Islands',
            es: 'Guía de viaje inteligente a las Islas Canarias',
            th: 'คู่มือท่องเที่ยวหมู่เกาะคานารีด้วยปัญญาประดิษฐ์'
        }
    },
    {
        id: 'viaggi',
        title: 'Viaggi AI Studio',
        icon: '✈️',
        category: 'ai',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://viaggi.ai.studio/',
        featured: false,
        desc: {
            it: 'Piattaforma di pianificazione itinerari di viaggio',
            en: 'Intelligent vacation & route planner',
            es: 'Planificador inteligente de vacaciones y rutas',
            th: 'ผู้วางแผนเส้นทางและทริปการเดินทางอัจฉริยะ'
        }
    },
    {
        id: 'illumina',
        title: 'Illumina AI',
        icon: '💡',
        category: 'ai',
        badge: 'AI Studio',
        badgeType: 'ai',
        url: 'https://illumina.ai.studio/',
        featured: false,
        desc: {
            it: 'Lighting design e simulazioni illuminotecniche',
            en: 'Architectural lighting design & simulations',
            es: 'Diseño arquitectónico e iluminación asistida',
            th: 'การออกแบบแสงสว่างและสถาปัตยกรรม'
        }
    },
    {
        id: 'vimade',
        title: 'Omni Landing (VI Made)',
        icon: '😊',
        category: 'ai',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://omni-landing-244018943158.europe-west1.run.app',
        featured: false,
        desc: {
            it: 'Landing page omnicanale su Google Cloud Run',
            en: 'Omnichannel landing page on Google Cloud Run',
            es: 'Landing page omnicanal en Google Cloud Run',
            th: 'หน้าแลนดิ้งเพจบน Google Cloud Run'
        }
    },
    {
        id: 'autoscuola_gh',
        title: 'Autoscuola Classic',
        icon: '🚘',
        category: 'business',
        badge: 'Portal',
        badgeType: 'app',
        url: 'https://grivetto.github.io/autoscuola/',
        featured: false,
        desc: {
            it: 'Portale didattico e quiz per patenti',
            en: 'Driving license quizzes & educational portal',
            es: 'Portal de autoescuela y preparación teórica',
            th: 'พอร์ทัลข้อสอบและบทเรียนใบขับขี่'
        }
    },
    {
        id: 'caf',
        title: 'CAF & Fiscale',
        icon: '🏢',
        category: 'business',
        badge: 'Services',
        badgeType: 'app',
        url: 'https://grivetto.github.io/caf/',
        featured: false,
        desc: {
            it: 'Assistenza fiscale, dichiarazioni e pratiche CAF',
            en: 'Tax advisory, fiscal services and filing support',
            es: 'Servicios de asesoría fiscal y declaraciones',
            th: 'บริการที่ปรึกษาภาษีและงานเอกสาร'
        }
    },
    {
        id: 'nena',
        title: 'Nena Portfolio',
        icon: '✨',
        category: 'showcase',
        badge: 'Showcase',
        badgeType: 'showcase',
        url: 'https://grivetto.github.io/nena/',
        featured: false,
        desc: {
            it: 'Spazio creativo ed esperienza visiva personalizzata',
            en: 'Creative visual space & tailored branding',
            es: 'Espacio creativo y marca visual personalizada',
            th: 'พื้นที่สร้างสรรค์และแบรนด์เฉพาะตัว'
        }
    },
    {
        id: 'michi',
        title: 'Michi Space',
        icon: '👤',
        category: 'showcase',
        badge: 'Showcase',
        badgeType: 'showcase',
        url: 'https://grivetto.github.io/michi/',
        featured: false,
        desc: {
            it: 'Showcase personale e galleria interattiva',
            en: 'Personal showcase & interactive gallery',
            es: 'Showcase personal y galería interactiva',
            th: 'แกลเลอรีส่วนตัวและการนำเสนอผลงาน'
        }
    },
    {
        id: 'guida',
        title: 'Guida Territoriale',
        icon: '📍',
        category: 'showcase',
        badge: 'Local',
        badgeType: 'showcase',
        url: 'https://grivetto.github.io/guida/',
        featured: false,
        desc: {
            it: 'Mappa e guida interattiva per punti di interesse locali',
            en: 'Interactive map & local points of interest guide',
            es: 'Guía y mapa interactivo de lugares locales',
            th: 'แผนที่และคู่มือท่องเที่ยวชุมชนท้องถิ่น'
        }
    }
];

const CATEGORIES = [
    {
        id: 'all',
        label: {
            it: 'Tutti',
            en: 'All',
            es: 'Todos',
            th: 'ทั้งหมด'
        },
        icon: '🌟'
    },
    {
        id: 'ai',
        label: {
            it: 'AI & Cloud',
            en: 'AI & Cloud',
            es: 'IA y Nube',
            th: 'AI และคลาวด์'
        },
        icon: '⚡'
    },
    {
        id: 'business',
        label: {
            it: 'Business & Servizi',
            en: 'Business & Services',
            es: 'Negocios y Servicios',
            th: 'ธุรกิจและบริการ'
        },
        icon: '💼'
    },
    {
        id: 'showcase',
        label: {
            it: 'Showcase & Web',
            en: 'Showcases',
            es: 'Portfolios',
            th: 'ผลงานและพอร์ต'
        },
        icon: '🎨'
    }
];

export default function WebProjectsShowcase() {
    const { language } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [isExpanded, setIsExpanded] = useState(false);

    const lang = useMemo(() => {
        if (['it', 'en', 'es', 'th'].includes(language)) return language;
        return 'en';
    }, [language]);

    // Filter projects
    const filteredProjects = useMemo(() => {
        if (selectedCategory === 'all') {
            return isExpanded 
                ? PROJECTS_DATA 
                : PROJECTS_DATA.slice(0, 8); // Top 8 featured by default
        }
        return PROJECTS_DATA.filter(p => p.category === selectedCategory);
    }, [selectedCategory, isExpanded]);

    // Counts per category
    const counts = useMemo(() => {
        return {
            all: PROJECTS_DATA.length,
            ai: PROJECTS_DATA.filter(p => p.category === 'ai').length,
            business: PROJECTS_DATA.filter(p => p.category === 'business').length,
            showcase: PROJECTS_DATA.filter(p => p.category === 'showcase').length
        };
    }, []);

    const toggleText = isExpanded
        ? (lang === 'it' ? 'Mostra Meno ▲' : lang === 'es' ? 'Mostrar Menos ▲' : lang === 'th' ? 'ย่อลง ▲' : 'Show Less ▲')
        : (lang === 'it' 
            ? `Mostra Tutti i ${PROJECTS_DATA.length} Progetti ▼` 
            : lang === 'es' 
                ? `Ver los ${PROJECTS_DATA.length} Proyectos ▼` 
                : lang === 'th' 
                    ? `ดูทั้ง ${PROJECTS_DATA.length} โครงการ ▼` 
                    : `Show All ${PROJECTS_DATA.length} Projects ▼`);

    return (
        <div className="web-projects-showcase" style={{ position: 'relative', zIndex: 10 }}>
            {/* Filter Category Chips */}
            <div className="wps-filter-tabs">
                {CATEGORIES.map(cat => {
                    const active = selectedCategory === cat.id;
                    const count = counts[cat.id];
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            className={`wps-tab-btn ${active ? 'active' : ''}`}
                            onClick={() => {
                                setSelectedCategory(cat.id);
                                if (cat.id !== 'all') {
                                    setIsExpanded(true);
                                }
                            }}
                        >
                            <span className="wps-tab-icon">{cat.icon}</span>
                            <span className="wps-tab-label">{cat.label[lang] || cat.label.en}</span>
                            <span className="wps-tab-count">{count}</span>
                        </button>
                    );
                })}
            </div>

            {/* Projects Grid */}
            <motion.div 
                layout
                className="wps-grid"
            >
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((proj) => {
                        const description = proj.desc[lang] || proj.desc.en;
                        return (
                            <motion.a
                                key={proj.id}
                                layout
                                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.25, ease: 'easeOut' }}
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="wps-card"
                            >
                                <div className="wps-card-header">
                                    <div className="wps-icon-wrapper">
                                        <span className="wps-icon">{proj.icon}</span>
                                    </div>
                                    <span className={`wps-badge wps-badge-${proj.badgeType}`}>
                                        {proj.badgeType === 'cloud' && <span className="wps-badge-pulse" />}
                                        {proj.badge}
                                    </span>
                                </div>

                                <div className="wps-card-body">
                                    <h4 className="wps-card-title">
                                        {proj.title}
                                        <span className="wps-card-arrow">↗</span>
                                    </h4>
                                    <p className="wps-card-desc">{description}</p>
                                </div>
                            </motion.a>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            {/* Expand / Collapse button (only on 'all' tab) */}
            {selectedCategory === 'all' && (
                <div className="wps-expand-wrapper">
                    <button
                        type="button"
                        className="wps-expand-btn"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        <span>{toggleText}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
