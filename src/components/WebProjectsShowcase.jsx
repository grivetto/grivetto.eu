import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import './WebProjectsShowcase.css';

const PROJECTS_DATA = [
    // =========================================================================
    // IN EVIDENZA — Real Estate & Business
    // =========================================================================
    {
        id: 'vetraio_arcangeli',
        title: 'Vetraio Arcangeli',
        icon: '🪟',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://vetraio-arcangeli.grivetto.eu/',
        featured: true,
        defaultFeatured: true,
        desc: {
            it: 'Vetraio a Torino con pronto intervento 24h: vetri, vetrocamera, specchi su misura e vetrine',
            en: '24/7 emergency glazier in Turin: glass replacement, double glazing, custom mirrors & storefronts',
            es: 'Cristalero 24h en Turín: sustitución de cristales, doble acristalamiento, espejos y escaparates',
            th: 'ช่างกระจกฉุกเฉิน 24 ชม. ในตูริน: เปลี่ยนกระจก กระจกสองชั้น กระจกเงาสั่งตัด และหน้าร้าน'
        }
    },
    {
        id: 'marco_immobiliare',
        title: 'Marco Immobiliare',
        icon: '🏡',
        category: 'business',
        badge: 'Real Estate',
        badgeType: 'heritage',
        url: 'https://marcoimmobiliare.it/',
        featured: true,
        defaultFeatured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Realevate',
                url: 'https://marcoimmobiliare.it/v1/',
                tooltip: 'V1 — Realevate Edition (34 immobili tra Torino, Monferrato e Asti)'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Privy',
                url: 'https://marcoimmobiliare.it/v2/',
                tooltip: 'V2 — Privy Collection (residenze, ville e palazzi storici)'
            },
            {
                id: 'v3',
                code: 'V3',
                sub: '12-Cap.',
                url: 'https://marcoimmobiliare.it/v3/',
                tooltip: 'V3 — Edizione editoriale in 12 capitoli'
            },
            {
                id: 'cr1',
                code: 'CR1',
                sub: 'Torino',
                url: 'https://real-estate-torino.grivetto.eu/',
                tooltip: 'Cloud Run — Real Estate Marco Grivetto Torino'
            },
            {
                id: 'cr2',
                code: 'CR2',
                sub: 'Clone',
                url: 'https://realestatetorino-clone.grivetto.eu/',
                tooltip: 'Cloud Run Clone — Real Estate Marco Grivetto'
            }
        ],
        desc: {
            it: 'Real Estate Marco Grivetto (Torino, Monferrato e Asti): residenze, ville e investimenti immobiliari',
            en: 'Real Estate Marco Grivetto (Turin, Monferrato & Asti): residences, villas & property investments',
            es: 'Real Estate Marco Grivetto (Turín, Monferrato y Asti): residencias, villas e inversiones',
            th: 'Real Estate Marco Grivetto (ตูริน มอนแฟร์ราโต และอัสติ): ที่พักอาศัย วิลล่า และการลงทุนอสังหาฯ'
        }
    },
    {
        id: 'atrio_immobiliare',
        title: 'ATRIO — Immobiliare',
        icon: '🏛️',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://atrio.grivetto.eu/',
        featured: true,
        defaultFeatured: true,
        desc: {
            it: 'Agenzia immobiliare a Torino: case, attici e ville selezionati, dati di quartiere e valutazione',
            en: 'Curated real estate agency in Turin: selected homes, penthouses & villas, area data & valuation',
            es: 'Agencia inmobiliaria en Turín: viviendas, áticos y villas seleccionados, datos de zona y tasación',
            th: 'เอเจนซีอสังหาริมทรัพย์คัดสรรในตูริน บ้าน เพนต์เฮาส์ วิลล่า ข้อมูลย่านและประเมินราคา'
        }
    },

    // =========================================================================
    // RISTORANTI — Siti Su Misura & Concept Unici (9)
    // =========================================================================
    {
        id: 'radice_torino',
        title: 'RADICE — Fine Dining',
        icon: '🌿',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/radice/',
        migrated: true,
        featured: true,
        defaultFeatured: true,
        desc: {
            it: 'Cucina italiana contemporanea a Torino: percorso in sette portate, materia prima piemontese e 22 coperti',
            en: 'Contemporary Italian fine dining in Turin: seven-course tasting menu, Piedmontese ingredients & 22 seats',
            es: 'Alta cocina italiana contemporánea en Turín: menú degustación de siete tiempos y 22 cubiertos',
            th: 'ไฟน์ไดนิ่งอาหารอิตาเลียนร่วมสมัยในตูริน คอร์ส 7 จาน วัตถุดิบพีดมอนต์ และห้องอาหาร 22 ที่นั่ง'
        }
    },
    {
        id: 'du_cesari',
        title: 'Dù Cesari',
        icon: '🍷',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/ducesari/',
        migrated: true,
        featured: true,
        defaultFeatured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Redesign',
                url: 'https://www.grivetto.eu/ducesari/',
                tooltip: 'V1 — Proposta Redesign trattoria romana Dù Cesari (Torino e Lissone)'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Dark & Gold',
                url: 'https://www.grivetto.eu/ducesari-dark/',
                tooltip: 'V2 — Concept Dark & Gold per Dù Cesari (Torino e Lissone)'
            },
            {
                id: 'v3',
                code: 'V3',
                sub: 'Nuovo Sito',
                url: 'https://test_risto1.grivetto.eu/',
                tooltip: 'V3 — Anteprima nuovo sito Dù Cesari (test_risto1.grivetto.eu)'
            }
        ],
        desc: {
            it: 'Trattoria romana Dù Cesari (tre sedi tra Torino e Lissone): menù, chef, eventi e proposte redesign',
            en: 'Roman trattoria Dù Cesari (three locations in Turin & Lissone): menu, chef, events & redesign concepts',
            es: 'Trattoria romana Dù Cesari (tres sedes en Turín y Lissone): menú, chef, eventos y propuestas web',
            th: 'ร้านอาหารโรมัน Dù Cesari (3 สาขาในตูรินและลิสโซเน): เมนู เชฟ อีเวนต์ และแนวคิดดีไซน์เว็บไซต์'
        }
    },
    {
        id: 'ortiga_ristorante',
        title: 'Ortiga — Ristorante Pizzeria',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/ortiga/',
        migrated: true,
        featured: true,
        desc: {
            it: 'Pizza d’autore e cucina italiana contemporanea a Torino dal 2020: menù e specialità',
            en: 'Artisanal pizza & contemporary Italian cuisine in Turin since 2020: menu & specialties',
            es: 'Pizza de autor y cocina italiana contemporánea en Turín desde 2020: menú y especialidades',
            th: 'พิซซ่าสูตรพิเศษและอาหารอิตาเลียนร่วมสมัยในตูรินตั้งแต่ปี 2020 เมนูและเมนูซิกเนเจอร์'
        }
    },
    {
        id: 'namaste_india',
        title: 'Namaste India',
        icon: '🪷',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/namaste/',
        migrated: true,
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Sito Redesign',
                url: 'https://www.grivetto.eu/namaste/',
                tooltip: 'V1 — Sito ristorante redesign Namaste (Corso Monte Cucco 26/B, Torino)'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'App Ordini',
                url: 'https://namaste-india.grivetto.eu/',
                tooltip: 'V2 — Web app ordini online e consegna diretta Namaste India (grivetto.eu)'
            }
        ],
        desc: {
            it: 'Cucina indiana a Torino dal 2003 (Corso Monte Cucco 26/B): sito ristorante e web app ordini a domicilio',
            en: 'Authentic Indian restaurant in Turin since 2003: dining showcase & online home-delivery ordering app',
            es: 'Cocina india en Turín desde 2003: web del restaurante y app de pedidos a domicilio',
            th: 'ร้านอาหารอินเดียแท้ในตูรินตั้งแต่ปี 2003: เว็บไซต์ร้านและระบบสั่งอาหารเดลิเวอรีออนไลน์'
        }
    },
    {
        id: 'gelateria_dantan',
        title: "Gelateria d'Antan — 3 Stili",
        icon: '🍦',
        category: 'restaurants',
        subGroup: 'custom',
        badge: '3 Stili',
        badgeType: 'heritage',
        url: 'https://gelato.grivetto.eu/',
        featured: true,
        desc: {
            it: "Gelateria d'Antan Torino (Tre Coni Gambero Rosso): selettore live tra 3 restyling Moderno, Futuristico e Retrò",
            en: "Gelateria d'Antan Turin (Three Cones Gambero Rosso): live switcher across Modern, Futuristic & Retro styles",
            es: "Gelateria d'Antan Turín (Tres Conos Gambero Rosso): selector en vivo entre estilos Moderno, Futurista y Retro",
            th: "Gelateria d'Antan ตูริน (รางวัล Gambero Rosso): สลับดีไซน์สด 3 สไตล์ โมเดิร์น ฟิวเจอริสติก และเรโทร"
        }
    },
    {
        id: 'soms',
        title: 'Circolo Ristorante SOMS',
        icon: '🏛️',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'heritage',
        url: 'https://soms.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Circolo Ristorante Campidoglio (SOMS Torino): cucina storica piemontese, pesce fresco e prenotazione tavoli',
            en: 'Circolo Ristorante Campidoglio (SOMS Turin): historic Piedmontese cuisine, fresh seafood & table booking',
            es: 'Circolo Ristorante Campidoglio (SOMS Turín): cocina histórica piamontesa, pescado fresco y reservas',
            th: 'Circolo Ristorante Campidoglio (SOMS ตูริน): อาหารพีดมอนต์ดั้งเดิม อาหารทะเลสด และระบบจองโต๊ะ'
        }
    },
    {
        id: 'michi',
        title: 'Ristorante Da Michi',
        icon: '🍝',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://michi.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Ristorante Da Michi: sapori autentici della cucina italiana, menù degustazione e atmosfera conviviale',
            en: 'Ristorante Da Michi: authentic Italian flavors, curated menu & warm dining showcase',
            es: 'Ristorante Da Michi: sabores auténticos de la cocina italiana, carta selecta y reservas',
            th: 'Ristorante Da Michi: รสชาติอาหารอิตาเลียนต้นตำรับ เมนูคัดสรร และบรรยากาศอบอุ่น'
        }
    },
    {
        id: 'ristorante',
        title: 'The Gastronomic Hub',
        icon: '🍽️',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://ristorante.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Quattro anime gastronomiche in un unico hub: esperienze culinarie, menù multilingua e prenotazioni',
            en: 'Four culinary identities in one hub: gastronomic experiences, multilingual menus & table booking',
            es: 'Cuatro almas gastronómicas en un solo hub: experiencias culinarias, menú multilingüe y reservas',
            th: 'ศูนย์รวมประสบการณ์อาหาร 4 สไตล์ เมนูหลายภาษา และระบบจองโต๊ะออนไลน์'
        }
    },
    {
        id: 'ristoai',
        title: 'RistoAI',
        icon: '👨‍🍳',
        category: 'restaurants',
        subGroup: 'custom',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/ristoai/',
        migrated: true,
        featured: true,
        desc: {
            it: 'Assistente AI per ordini e ristorazione smart',
            en: 'AI assistant for smart restaurant workflows',
            es: 'Asistente de IA para hostelería inteligente',
            th: 'ระบบปัญญาประดิษฐ์สำหรับร้านอาหารอัจฉริยะ'
        }
    },

    // =========================================================================
    // RISTORANTI — App Delivery · Concept "Pizza da Omar" (20)
    // =========================================================================
    {
        id: 'pizza_da_omar',
        title: 'Pizza da Omar',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Concept #1',
        badgeType: 'cloud',
        url: 'https://pizza-da-omar.grivetto.eu/',
        featured: true,
        defaultFeatured: true,
        isConceptLead: true,
        desc: {
            it: 'Concept capostipite ordini a domicilio: pizza, tegamino e kebab online a Torino (base di tutte le 20 app delivery)',
            en: 'Flagship delivery ordering concept: online pizza, tegamino & kebab in Turin (template powering all 20 delivery apps)',
            es: 'Concepto original de pedidos a domicilio: pizza, tegamino y kebab online en Turín (base de las 20 apps delivery)',
            th: 'ต้นแบบเว็บแอปสั่งอาหารเดลิเวอรี Pizza da Omar ตูริน (โครงสร้างหลักของเว็บสั่งอาหารทั้ง 20 ร้าน)'
        }
    },
    {
        id: 'risto_generico_demo',
        title: 'Il Tuo Ristorante (Suite)',
        icon: '🎛️',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://risto-generico.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'App Ordini',
                url: 'https://risto-generico.grivetto.eu/',
                tooltip: 'V1 — Demo web app ordinazioni ristorante con menù, carrello e consegna'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Personalizza',
                url: 'https://risto-generico.grivetto.eu/personalizza',
                tooltip: 'V2 — Configuratore live per personalizzare brand, menù e stile'
            }
        ],
        desc: {
            it: 'Suite white-label ordinazioni ristorante: demo ordini a domicilio e configuratore live del brand',
            en: 'White-label restaurant ordering suite: live delivery demo & real-time brand/menu configurator',
            es: 'Suite white-label para restaurantes: demo de pedidos a domicilio y configurador de marca en vivo',
            th: 'ชุดเว็บแอปสั่งอาหารร้านอาหารแบบปรับแต่งได้: เดโมสั่งอาหารและเครื่องมือตั้งค่าแบรนด์สด'
        }
    },
    {
        id: 'campanella_delivery',
        title: 'Campanella — Delivery',
        icon: '🥙',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://campanella-pizza-kebab.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Web app ordini a domicilio per Pizza Kebab Campanella Torino: 39 pizze in 3 formati, kebab, tacos e KDS cucina',
            en: 'Online delivery ordering web app for Pizza Kebab Campanella Turin: 39 pizzas in 3 sizes, kebab, tacos & kitchen KDS',
            es: 'Web app de pedidos a domicilio para Pizza Kebab Campanella Turín: 39 pizzas en 3 tamaños, kebab, tacos y KDS cocina',
            th: 'เว็บแอปสั่งอาหารเดลิเวอรีสำหรับ Pizza Kebab Campanella ตูริน พิซซ่า 39 หน้า 3 ขนาด เคบับ ทาโก้ และระบบครัว KDS'
        }
    },
    {
        id: 'da_pecchia',
        title: 'Da Pecchia',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://da-pecchia.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Da Pecchia Pizza e Sfizi (Via Genova 63, Torino): pizza a lunga lievitazione a domicilio',
            en: 'Da Pecchia Pizza & Sfizi (Via Genova 63, Turin): long-fermentation pizza delivery app',
            es: 'Da Pecchia Pizza y Sfizi (Via Genova 63, Turín): pizza de larga fermentación a domicilio',
            th: 'Da Pecchia Pizza & Sfizi (ตูริน): เว็บแอปสั่งพิซซ่าแป้งหมักนานพร้อมจัดส่งถึงบ้าน'
        }
    },
    {
        id: 'la_margherita',
        title: 'La Margherita',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://la-margherita.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Pizzeria La Margherita (Via Vespucci 53/D, Crocetta): ordini online e consegna diretta',
            en: 'Pizzeria La Margherita (Crocetta, Turin): online pizza ordering & direct courier delivery',
            es: 'Pizzeria La Margherita (Crocetta, Turín): pedidos online de pizza y entrega directa',
            th: 'Pizzeria La Margherita (โครเชตตา ตูริน): สั่งพิซซ่าออนไลน์และจัดส่งโดยตรง'
        }
    },
    {
        id: 'baita_7_nani',
        title: 'Baita dei 7 Nani',
        icon: '🥘',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://baita-dei-7-nani.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Via Andrea Doria 5, Torino Centro: cucina piemontese, paste fresche e brasati a domicilio',
            en: 'Via Andrea Doria 5, Downtown Turin: Piedmontese cuisine, fresh pasta & braised dishes delivery',
            es: 'Via Andrea Doria 5, Turín Centro: cocina piamontesa, pastas frescas y estofados a domicilio',
            th: 'ร้านอาหารพื้นเมืองพีดมอนต์ใจกลางตูริน พาสต้าเส้นสดและเนื้อตุ๋นพร้อมบริการเดลิเวอรี'
        }
    },
    {
        id: 'da_irene',
        title: 'Da Irene',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://da-irene.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Pizzeria Da Irene a Torino: pizza a lunga lievitazione, vassoio online e consegna calda',
            en: 'Pizzeria Da Irene in Turin: long-fermentation pizza, online tray & hot home delivery',
            es: 'Pizzeria Da Irene en Turín: pizza de larga fermentación, pedido online y entrega caliente',
            th: 'Pizzeria Da Irene ตูริน: พิซซ่าแป้งหมักนาน สั่งออนไลน์และจัดส่งร้อนถึงบ้าน'
        }
    },
    {
        id: 'gandhi',
        title: 'Gandhi',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://gandhi.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Gandhi Ristorante Indiano a Torino: curry, specialità tandoori e naan a domicilio',
            en: 'Gandhi Indian Restaurant in Turin: curry, tandoori specialties & fresh naan delivery',
            es: 'Gandhi Restaurante Indio en Turín: curry, especialidades tandoori y naan a domicilio',
            th: 'ร้านอาหารอินเดีย Gandhi ตูริน: แกง ทันดูรี และแป้งนานอบสดส่งตรงถึงบ้าน'
        }
    },
    {
        id: 'shri_ganesh',
        title: 'Shri Ganesh',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://shri-ganesh.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Shri Ganesh Torino: cucina indiana autentica a domicilio, curry speziati e forno tandoor',
            en: 'Shri Ganesh Turin: authentic Indian home delivery, spiced curries & tandoor oven dishes',
            es: 'Shri Ganesh Turín: cocina india auténtica a domicilio, currys especiados y horno tandoor',
            th: 'Shri Ganesh ตูริน: อาหารอินเดียแท้เดลิเวอรี แกงเครื่องเทศและเมนูเตาทันดูร์'
        }
    },
    {
        id: 'zaika',
        title: 'Zaika',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://zaika.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Zaika Ristorante Indiano a Torino: ordini online di curry, biryani, tandoori e pane naan',
            en: 'Zaika Indian Restaurant in Turin: online ordering for curry, biryani, tandoori & naan',
            es: 'Zaika Restaurante Indio en Turín: pedidos online de curry, biryani, tandoori y naan',
            th: 'Zaika ร้านอาหารอินเดียตูริน: สั่งแกง ข้าวหมกบริยานี ทันดูรี และนานออนไลน์'
        }
    },
    {
        id: 'jaipur',
        title: 'Jaipur',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://jaipur.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Jaipur Ristorante Indiano a Torino: sapori del Rajasthan, curry e tandoori a domicilio',
            en: 'Jaipur Indian Restaurant in Turin: Rajasthan flavors, curries & tandoori delivery',
            es: 'Jaipur Restaurante Indio en Turín: sabores de Rajastán, currys y tandoori a domicilio',
            th: 'Jaipur ร้านอาหารอินเดียตูริน: รสชาติสไตล์ราชาสถาน แกงและทันดูรีเดลิเวอรี'
        }
    },
    {
        id: 'karmacola',
        title: 'Karmacola',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://karmacola.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Karmacola Torino: cucina indiana contemporanea, curry aromatici e naan con consegna diretta',
            en: 'Karmacola Turin: contemporary Indian kitchen, aromatic curries & naan direct delivery',
            es: 'Karmacola Turín: cocina india contemporánea, currys aromáticos y naan con entrega directa',
            th: 'Karmacola ตูริน: อาหารอินเดียร่วมสมัย แกงหอมกรุ่นและนานพร้อมจัดส่งโดยตรง'
        }
    },
    {
        id: 'taj_mahal',
        title: 'Taj Mahal',
        icon: '🕌',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://taj-mahal.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Taj Mahal Torino: classici della tradizione indiana, tandoori e pane caldo a domicilio',
            en: 'Taj Mahal Turin: classic Indian specialties, tandoori dishes & warm naan delivery',
            es: 'Taj Mahal Turín: clásicos de la cocina india, platos tandoori y naan caliente a domicilio',
            th: 'Taj Mahal ตูริน: อาหารอินเดียต้นตำรับ เมนูทันดูรีและแป้งนานร้อนๆ เดลิเวอรี'
        }
    },
    {
        id: 'dawat',
        title: 'Dawat',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://dawat.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Dawat Torino: cucina indiana espressa a domicilio con curry, biryani e forno tandoor',
            en: 'Dawat Turin: freshly prepared Indian delivery with curry, biryani & tandoor specialties',
            es: 'Dawat Turín: cocina india recién hecha a domicilio con curry, biryani y horno tandoor',
            th: 'Dawat ตูริน: อาหารอินเดียปรุงสดเดลิเวอรี แกง บริยานี และเมนูเตาทันดูร์'
        }
    },
    {
        id: 'haveli',
        title: 'Haveli',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://haveli.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Haveli Ristorante Indiano a Torino: menù tradizionale, tandoori e consegna rapida a casa',
            en: 'Haveli Indian Restaurant in Turin: traditional menu, tandoori & fast home delivery',
            es: 'Haveli Restaurante Indio en Turín: menú tradicional, tandoori y entrega rápida a casa',
            th: 'Haveli ร้านอาหารอินเดียตูริน: เมนูดั้งเดิม ทันดูรี และบริการจัดส่งด่วนถึงบ้าน'
        }
    },
    {
        id: 'east_asian_kitchen',
        title: 'East Asian Kitchen',
        icon: '🥢',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://east-asian-kitchen.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Cucina asiatica a domicilio a Torino: noodles, piatti al wok e antipasti cotti al momento',
            en: 'Asian kitchen home delivery in Turin: wok dishes, noodles & freshly cooked starters',
            es: 'Cocina asiática a domicilio en Turín: noodles, platos al wok y entrantes al momento',
            th: 'อาหารเอเชียเดลิเวอรีในตูริน ก๋วยเตี๋ยว ผัดกระทะร้อน และอาหารเรียกน้ำย่อยปรุงสด'
        }
    },
    {
        id: 'qualeaty',
        title: 'Qualeaty',
        icon: '🍔',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://qualeaty.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Qualeaty Torino: burger gourmet e panini a domicilio con carne selezionata e pane tostato',
            en: 'Qualeaty Turin: gourmet burgers & sandwiches delivered hot with selected beef & toasted buns',
            es: 'Qualeaty Turín: hamburguesas gourmet y sándwiches a domicilio con carne seleccionada',
            th: 'Qualeaty ตูริน: เบอร์เกอร์กูร์เมต์และแซนด์วิชเดลิเวอรี เนื้อคัดพิเศษและขนมปังปิ้งสด'
        }
    },
    {
        id: 'ritual_brasileiro',
        title: 'Ritual Brasileiro',
        icon: '🥩',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://ritual-brasileiro.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Ritual Brasileiro Torino: carni alla brace, churrasco e specialità brasiliane a domicilio',
            en: 'Ritual Brasileiro Turin: charcoal-grilled meats, churrasco & Brazilian specialties delivery',
            es: 'Ritual Brasileiro Turín: carnes a la brasa, churrasco y especialidades brasileñas a domicilio',
            th: 'Ritual Brasileiro ตูริน: เนื้อย่างเตาถ่าน ชูร์ราสโก และอาหารบราซิลแท้เดลิเวอรี'
        }
    },
    {
        id: 'taiyo_sushi',
        title: 'Taiyo Sushi',
        icon: '🍣',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://taiyo-sushi.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Taiyo Sushi Torino: sushi, uramaki, sashimi e cucina giapponese preparati al momento',
            en: 'Taiyo Sushi Turin: sushi, uramaki, sashimi & Japanese dishes freshly prepared for delivery',
            es: 'Taiyo Sushi Turín: sushi, uramaki, sashimi y cocina japonesa preparada al momento',
            th: 'Taiyo Sushi ตูริน: ซูชิ อุรามากิ ซาชิมิ และอาหารญี่ปุ่นปั้นสดพร้อมจัดส่ง'
        }
    },
    {
        id: 'rock_burger',
        title: 'Rock Burger',
        icon: '🎸',
        category: 'restaurants',
        subGroup: 'omar_concept',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://rock-burger.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Rock Burger Torino: burger artigianali, patatine croccanti e panini caldi a domicilio',
            en: 'Rock Burger Turin: handcrafted burgers, crispy fries & hot sandwiches home delivery',
            es: 'Rock Burger Turín: hamburguesas artesanas, patatas crujientes y bocadillos a domicilio',
            th: 'Rock Burger ตูริน: เบอร์เกอร์ทำมือ เฟรนช์ฟรายส์กรอบ และแซนด์วิชร้อนเดลิเวอรี'
        }
    },

    // =========================================================================
    // BELLEZZA — Natural Etre (Uno, Due, Tre) & Combo Specialità Beauty (4)
    // =========================================================================
    {
        id: 'naturaleuno',
        title: 'Natural Etre — Uno',
        icon: '🌿',
        category: 'beauty',
        badge: 'Restyling V1',
        badgeType: 'app',
        url: 'https://naturaleuno.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Prima edizione restyling Natural Etre Torino (dal 2009): epilazione laser e filo, podologia, dermopigmentazione, gallery e FAQ',
            en: 'First restyling edition for Natural Etre Turin (since 2009): diode laser & threading, podology, dermopigmentation, gallery & FAQ',
            es: 'Primera edición de rediseño para Natural Etre Turín (desde 2009): láser de diodo, podología, dermopigmentación, galería y FAQ',
            th: 'เวอร์ชันรีดีไซน์แรกของ Natural Etre ตูริน (ตั้งแต่ปี 2009): เลเซอร์กำจัดขน ดูแลเท้า สักคิ้วกึ่งถาวร แกลเลอรี และคำถามพบบ่อย'
        }
    },
    {
        id: 'naturaledue',
        title: 'Natural Etre — Due',
        icon: '✨',
        category: 'beauty',
        badge: 'Editoriale V2',
        badgeType: 'showcase',
        url: 'https://naturaledue.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Redesign editoriale spa per Natural Etre Torino: estetica sensoriale, percorsi viso e corpo e prenotazione rapida',
            en: 'Editorial luxury spa redesign for Natural Etre Turin: botanical aesthetics, face & body rituals & direct booking',
            es: 'Rediseño editorial spa para Natural Etre Turín: estética sensorial, rituales faciales y corporales y reserva rápida',
            th: 'รีดีไซน์สไตล์สปาหรูสำหรับ Natural Etre ตูริน: ความงามเชิงพฤกษศาสตร์ ทรีตเมนต์ผิวหน้า-ผิวกาย และจองคิวทันที'
        }
    },
    {
        id: 'naturaletre',
        title: 'Natural Etre — Tre & Card',
        icon: '🌸',
        category: 'beauty',
        badge: 'Sito + PWA PRO',
        badgeType: 'app',
        url: 'https://naturaletre.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v3',
                code: 'Sito',
                sub: 'Naturaletre',
                url: 'https://naturaletre.grivetto.eu/',
                tooltip: 'Sito Natural Etre Torino + accesso tessera fedeltà (naturaletre.grivetto.eu)'
            },
            {
                id: 'card',
                code: 'Card',
                sub: 'Fiorellini PRO',
                url: 'https://naturaletre-card.grivetto.eu/',
                tooltip: 'PWA tessera fedeltà digitale a fiorellini, QR in cassa e reportistica PRO (naturaletre-card.grivetto.eu)'
            }
        ],
        desc: {
            it: 'Sito Natural Etre integrato con App PRO tessera fedeltà a fiorellini, QR scanner in cassa, compleanni e reportistica',
            en: 'Natural Etre website integrated with PRO Fiorellini digital loyalty PWA, counter QR scanner, birthdays & analytics',
            es: 'Web Natural Etre integrada con PWA PRO de fidelización Fiorellini, escáner QR en caja, cumpleaños y analítica',
            th: 'เว็บไซต์ Natural Etre ผสานเว็บแอปบัตรสะสมแต้ม Fiorellini ระดับ PRO สแกน QR หน้าเคาน์เตอร์ วันเกิด และรายงานสถิติ'
        }
    },
    {
        id: 'beauty_specialties_combo',
        title: 'Beauty & Wellness — Combo Specialità',
        icon: '💆‍♀️',
        category: 'beauty',
        badge: '4 Specialità',
        badgeType: 'heritage',
        url: 'https://lessenza-salon.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'hair',
                code: 'Hair',
                sub: "L'Essenza",
                url: 'https://lessenza-salon.grivetto.eu/',
                tooltip: "Hair Salon — L'Essenza Salone di Parrucchieri di Lusso (Cloud Run)"
            },
            {
                id: 'barber',
                code: 'Barber',
                sub: 'Barbe',
                url: 'https://barbe.grivetto.eu/',
                tooltip: "Barber & Hair — Edizione statica su barbe.grivetto.eu"
            },
            {
                id: 'spa',
                code: 'Spa',
                sub: 'Busico',
                url: 'https://customer-busico.grivetto.eu/',
                tooltip: 'Beauty & Spa — Centro benessere Busico: trattamenti viso e percorsi relax'
            },
            {
                id: 'estetica',
                code: 'Estetica',
                sub: 'Aura',
                url: 'https://estetista.grivetto.eu/',
                tooltip: 'Estetica & Wellness — Aura Beauty & Wellness: trattamenti e prenotazioni online'
            }
        ],
        desc: {
            it: "Combo di specialità beauty e benessere: parrucchiere L'Essenza, barberia Barbe, spa Busico e centro estetico Aura Wellness",
            en: "Beauty & wellness specialties combo: L'Essenza luxury hair salon, Barbe barbering, Busico spa & Aura esthetics clinic",
            es: "Combo de especialidades beauty y bienestar: peluquería L'Essenza, barbería Barbe, spa Busico y estética Aura Wellness",
            th: "รวมเว็บไซต์เฉพาะทางด้านความงามและสปา: ซาลอน L'Essenza บาร์เบอร์ Barbe สปา Busico และคลินิกความงาม Aura Wellness"
        }
    },

    // =========================================================================
    // ALTRI PROGETTI — AI & Cloud, Business & Servizi, Showcase & Web
    // =========================================================================
    {
        id: 'teoriab',
        title: 'TeoriaB — Quiz Patente',
        icon: '🚗',
        category: 'business',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/teoriab/',
        migrated: true,
        featured: true,
        defaultFeatured: true,
        desc: {
            it: 'Simulatore esame teoria patente B: 30 domande in 20′, allenamento per argomento e ripasso errori',
            en: 'Driving license B theory exam simulator: 30 questions in 20′, topic practice & mistake review',
            es: 'Simulador examen teórico permiso B: 30 preguntas en 20′, práctica por temas y repaso de errores',
            th: 'โปรแกรมจำลองสอบทฤษฎีใบขับขี่ B: 30 ข้อใน 20 นาที ฝึกตามหัวข้อและทบทวนข้อผิดพลาด'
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
        defaultFeatured: true,
        desc: {
            it: 'Cabina di comando operativa, ecosistema Money e telemetria live della flotta su operai.json',
            en: 'Operational cyberdesk, Money quant ecosystem & live multi-node fleet telemetry via operai.json',
            es: 'Cyberdesk operativo, ecosistema Money y telemetría en vivo de la flota vía operai.json',
            th: 'ศูนย์ควบคุม Cyberdesk ระบบ Money และเทเลเมทรีโหนดแบบเรียลไทม์ผ่าน operai.json'
        }
    },
    {
        id: 'officina_olfattiva',
        title: 'Officina Olfattiva — Profumeria',
        icon: '🧴',
        category: 'business',
        badge: 'PWA + Ordini',
        badgeType: 'app',
        url: 'https://profumi.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Profumeria d’atelier in PWA installabile: catalogo fragranze con piramide olfattiva, scelta formato e ordini diretti dal telefono',
            en: 'Installable PWA boutique perfumery: curated fragrance catalog with scent pyramid, bottle size selector & direct mobile ordering',
            es: 'Perfumería de autor en PWA instalable: catálogo de fragancias con pirámide olfativa, selección de formato y pedidos directos desde el móvil',
            th: 'ร้านน้ำหอมอาเตอลิเยร์แบบ PWA ติดตั้งได้: แค็ตตาล็อกน้ำหอมพร้อมพีระมิดกลิ่น เลือกขนาดขวด และสั่งซื้อได้ทันทีจากมือถือ'
        }
    },
    {
        id: 'stac_co2',
        title: 'STAC Ricambi — Tessera CO₂',
        icon: '🫧',
        category: 'business',
        badge: 'PWA + Wallet',
        badgeType: 'app',
        url: 'https://stac.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Ricambi Elettrodomestici (4 sedi a Torino): tessera digitale Ricariche CO₂ da 10 timbri integrata con Google Wallet LIVE e QR al banco',
            en: 'Appliance spare parts (4 stores in Turin): 10-stamp digital CO₂ refill loyalty card with live Google Wallet pass & counter QR scanner',
            es: 'Recambios de electrodomésticos (4 tiendas en Turín): tarjeta digital de recargas CO₂ de 10 sellos con Google Wallet en vivo y QR en caja',
            th: 'ร้านอะไหล่เครื่องใช้ไฟฟ้า STAC (4 สาขาในตูริน): บัตรสะสมแต้มเติมแก๊ส CO₂ ดิจิทัล 10 ดวง รองรับ Google Wallet และสแกน QR หน้าเคาน์เตอร์'
        }
    },
    {
        id: 'giusy_stefano',
        title: 'Giusy & Stefano — Formaggi e Salumi',
        icon: '🧀',
        category: 'business',
        badge: 'PWA + Wallet',
        badgeType: 'app',
        url: 'https://giusyestefano.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Eccellenze di Formaggi e Salumi dal 1984 (Mercato di Corso Svizzera, Torino): sito vetrina, tessera da 18 timbri e Google Wallet LIVE',
            en: 'Artisanal cheeses & cured meats in Turin since 1984 (Mercato di Corso Svizzera): storefront, 18-stamp loyalty card & live Google Wallet',
            es: 'Quesos y embutidos artesanales en Turín desde 1984 (Mercato di Corso Svizzera): web, tarjeta de 18 sellos y Google Wallet en vivo',
            th: 'ชีสและซาลูมีอิตาเลียนต้นตำรับในตูรินตั้งแต่ปี 1984 (Mercato di Corso Svizzera): เว็บไซต์ บัตรสะสมแต้ม 18 ดวง และ Google Wallet'
        }
    },
    {
        id: 'fidelity_card_pwa',
        title: 'Fidelity Card — Suite Wallet',
        icon: '🎟️',
        category: 'business',
        badge: 'White-Label',
        badgeType: 'app',
        url: 'https://fidelity.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Piattaforma white-label per tessere fedeltà digitali installabili (PWA + Google Wallet LIVE): QR scanner, Area Admin con PIN e timbri in tempo reale',
            en: 'White-label digital loyalty card platform (installable PWA + live Google Wallet): QR scanner, PIN-protected counter admin & real-time stamps',
            es: 'Plataforma white-label de tarjetas de fidelidad digitales (PWA + Google Wallet): escáner QR, caja admin con PIN y sellos en tiempo real',
            th: 'แพลตฟอร์มบัตรสะสมแต้มดิจิทัลแบบ White-Label (PWA + Google Wallet): สแกน QR ระบบเคาน์เตอร์รหัส PIN และสะสมแต้มเรียลไทม์'
        }
    },
    {
        id: 'ottica_ferrari',
        title: 'Ottica Ferrari',
        icon: '👓',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://otticaferrari-demo.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Restyling',
                url: 'https://otticaferrari-demo.grivetto.eu/',
                tooltip: 'V1 — Proposta restyling Cloud Run Ottica Ferrari Torino'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Classic',
                url: 'https://otticaferrari.grivetto.eu/',
                tooltip: 'V2 — Edizione classica Ottica Ferrari Optometria & Contattologia'
            }
        ],
        desc: {
            it: 'Centro optometrico a Torino dal 1983: analisi visiva, contattologia e occhiali su misura',
            en: 'Optometry center in Turin since 1983: eye exams, contactology & bespoke eyewear',
            es: 'Centro optométrico en Turín desde 1983: análisis visual, contactología y gafas a medida',
            th: 'ศูนย์ทัศนมาตรในตูรินตั้งแต่ปี 1983 ตรวจสายตา คอนแทคเลนส์ และแว่นตาเฉพาะบุคคล'
        }
    },
    {
        id: 'farmacia_rinetti',
        title: 'Farmacia Rinetti',
        icon: '🩺',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://farmacia-rinetti-moderno.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Moderno',
                url: 'https://farmacia-rinetti-moderno.grivetto.eu/',
                tooltip: 'V1 — Edizione moderna Farmacia Rinetti Corso Lecce 31, Torino'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Demo',
                url: 'https://farmacia-rinetti-demo.grivetto.eu/',
                tooltip: 'V2 — Versione demo completa servizi e prenotazioni Farmacia Rinetti'
            }
        ],
        desc: {
            it: 'Esami strumentali, analisi, prenotazioni e ordini farmaci a Torino (Corso Lecce 31)',
            en: 'Diagnostics, lab tests, online bookings & pharmacy orders in Turin (Corso Lecce 31)',
            es: 'Análisis clínicos, pruebas, citas y pedidos de farmacia en Turín (Corso Lecce 31)',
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
        id: 'grivetto_pages',
        title: 'Grivetto Digital & Editorial',
        icon: '🐧',
        category: 'showcase',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://grivetto-digital.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Digital',
                url: 'https://grivetto-digital.grivetto.eu/',
                tooltip: 'V1 — Digital Resilience & IT Architecture su Cloud Run (grivetto-digital.grivetto.eu)'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'CF Pages',
                url: 'https://grivetto-eu.pages.dev/',
                tooltip: 'V2 — Portfolio editoriale minimalista su Cloudflare Pages'
            }
        ],
        desc: {
            it: 'Digital Resilience & IT Architecture: portfolio editoriale tra Cloud Run e Cloudflare Pages',
            en: 'Digital Resilience & IT Architecture: editorial portfolio across Cloud Run & Cloudflare Pages',
            es: 'Digital Resilience & IT Architecture: portfolio editorial en Cloud Run y Cloudflare Pages',
            th: 'พอร์ตโฟลิโอสถาปัตยกรรมไอทีและฟรอนต์เอนด์บน Cloud Run และ Cloudflare Pages'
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
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/drpaws/',
        migrated: true,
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
        title: 'Dedonato Cicli Torino',
        icon: '🚲',
        category: 'business',
        badge: 'Next.js mc2',
        badgeType: 'cloud',
        url: 'https://dedonato.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Next.js mc2',
                url: 'https://dedonato.grivetto.eu/',
                tooltip: 'V1 — Dedonato Cicli Next.js self-hosted su nodo mc2'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Cloud Run',
                url: 'https://dedonato-cicli.grivetto.eu/',
                tooltip: 'V2 — Edizione Cloud Run Dedonato Cicli Torino'
            }
        ],
        desc: {
            it: 'Negozio bici, officina e biomeccanica 3D a Torino dal 1985: catalogo corsa, gravel ed e-bike',
            en: 'Bike shop, workshop & 3D biomechanics in Turin since 1985: road, gravel & e-bike catalog',
            es: 'Tienda de bicicletas, taller y biomecánica 3D en Turín desde 1985: carretera, gravel y e-bike',
            th: 'ร้านจักรยาน ศูนย์ซ่อม และไบโอเมคานิกส์ 3 มิติในตูรินตั้งแต่ปี 1985: เสือหมอบ กราเวล และอีไบค์'
        }
    },
    {
        id: 'gigi_decoratore',
        title: 'Gigi il Decoratore',
        icon: '🖌️',
        category: 'business',
        badge: 'grivetto.eu',
        badgeType: 'heritage',
        url: 'https://gigi.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Artigiano decoratore di lusso tra Torino, Milano e Roma: finiture d’interni e restauri decorativi',
            en: 'Luxury artisanal interior decorator across Turin, Milan & Rome: bespoke finishes & restoration',
            es: 'Artesano decorador de lujo en Turín, Milán y Roma: acabados de interiores y restauración',
            th: 'ช่างตกแต่งภายในระดับหรูในตูริน มิลาน และโรม: งานศิลปะผนังและบูรณะตกแต่งพิเศษ'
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
        id: 'serena_acrobatics',
        title: 'Serena Franceri — Acrobatics',
        icon: '🤸‍♀️',
        category: 'showcase',
        badge: 'grivetto.eu',
        badgeType: 'showcase',
        url: 'https://serenissa99.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Tessuti Aerei',
                url: 'https://serenissa99.grivetto.eu/',
                tooltip: 'V1 — Serena Franceri: Tessuti Aerei, gallery e diario sportivo'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Bungee',
                url: 'https://serena.grivetto.eu/',
                tooltip: 'V2 — Serena Franceri: Bungee Acrobatics & protocolli di volo'
            },
            {
                id: 'v3',
                code: 'V3',
                sub: 'Full Edition',
                url: 'https://serenissa99-it.grivetto.eu/',
                tooltip: 'V3 — Edizione completa Bungee Acrobatics & Tessuti Aerei'
            }
        ],
        desc: {
            it: 'Portfolio digitale Serena Franceri: tessuti aerei, bungee acrobatics, gallery e diario sportivo',
            en: 'Serena Franceri digital portfolio: aerial silks, bungee acrobatics, gallery & training journal',
            es: 'Portfolio digital de Serena Franceri: telas aéreas, bungee acrobatics, galería y diario deportivo',
            th: 'พอร์ตโฟลิโอดิจิทัล Serena Franceri: กายกรรมผ้าแพรและบันจี้ แกลเลอรี และบันทึกการฝึกซ้อม'
        }
    },
    {
        id: 'bottega_del_sordo',
        title: 'La Bottega del Sordo',
        icon: '🦾',
        category: 'showcase',
        badge: 'Cyberpunk',
        badgeType: 'showcase',
        url: 'https://labottegadelsordo.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Neo-Torino Cyber-Hardware & Neural Repairs: laboratorio riparazione cyber-deck, comm-link e impianti acustici',
            en: 'Neo-Turin Cyber-Hardware & Neural Repairs: cyberpunk concept lab for cyber-decks & acoustic implants',
            es: 'Neo-Turín Cyber-Hardware & Neural Repairs: laboratorio cyberpunk de cyber-decks e implantes acústicos',
            th: 'Neo-Turin Cyber-Hardware & Neural Repairs: โชว์เคสไซเบอร์พังก์ซ่อมไซเบอร์เด็คและอุปกรณ์ประสาทเสียง'
        }
    },
    {
        id: 'ballerina',
        title: 'Ballerina — Il Movimento',
        icon: '🩰',
        category: 'showcase',
        badge: 'grivetto.eu',
        badgeType: 'showcase',
        url: 'https://ballerina.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Portfolio dinamico danza classica e performativa in 4 atti',
            en: 'Performing arts & classical dance portfolio in 4 acts',
            es: 'Portfolio de danza clásica y artes escénicas en 4 actos',
            th: 'พอร์ตโฟลิโอศิลปะการแสดงและการเต้นบัลเลต์ 4 องก์'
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
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://www.grivetto.eu/omni/',
        migrated: true,
        featured: false,
        desc: {
            it: 'Landing page omnicanale su grivetto.eu',
            en: 'Omnichannel landing page on grivetto.eu',
            es: 'Landing page omnicanal en grivetto.eu',
            th: 'หน้าแลนดิ้งเพจบน grivetto.eu'
        }
    },
    {
        id: 'autoscuola_gh',
        title: 'Autoscuola Guido Benissimo',
        icon: '🚘',
        category: 'business',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://autoscuola.grivetto.eu/',
        featured: true,
        desc: {
            it: '30 anni di esperienza a Torino: corsi patente auto/moto e prenotazione lezioni',
            en: '30 years of driving school experience in Turin: car/bike licenses & free lesson booking',
            es: '30 años de experiencia en Turín: cursos de conducir coche/moto y reserva de clases',
            th: 'โรงเรียนสอนขับรถในตูรินกว่า 30 ปี: หลักสูตรใบขับขี่รถยนต์/มอเตอร์ไซค์และจองเรียน'
        }
    },
    {
        id: 'guida',
        title: 'Quiz Guida & Sicurezza',
        icon: '🚦',
        category: 'business',
        badge: 'grivetto.eu',
        badgeType: 'app',
        url: 'https://guida.grivetto.eu/',
        featured: false,
        desc: {
            it: 'Allenamento interattivo su precedenze, distanza di sicurezza e norme di guida',
            en: 'Interactive driving rules quiz covering right-of-way, safe distance & road safety',
            es: 'Cuestionario interactivo sobre normas de tráfico, distancia de seguridad y conducción',
            th: 'แบบฝึกหัดกฎจราจรแบบโต้ตอบ ระยะปลอดภัย และการขับขี่อย่างปลอดภัย'
        }
    },
    {
        id: 'caf',
        title: 'CAF Italia — 3 Stili',
        icon: '🏢',
        category: 'business',
        badge: '3 Stili',
        badgeType: 'app',
        url: 'https://caf.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Centro di Assistenza Fiscale in 3 versioni selezionabili: Moderna, Multietnica e Istituzionale',
            en: 'Tax advisory & CAF portal with 3 live selectable editions: Modern, Multi-ethnic & Institutional',
            es: 'Asesoría fiscal CAF en 3 versiones seleccionables: Moderna, Multiétnica e Institucional',
            th: 'พอร์ทัลที่ปรึกษาภาษี CAF เลือกสลับได้ 3 รูปแบบ: โมเดิร์น พหุวัฒนธรรม และสถาบัน'
        }
    },
    {
        id: 'thay',
        title: 'Secret Thai — Travel',
        icon: '🏝️',
        category: 'showcase',
        badge: 'grivetto.eu',
        badgeType: 'showcase',
        url: 'https://thay.grivetto.eu/',
        featured: true,
        desc: {
            it: 'Esperienze di viaggio di lusso in Thailandia: spiagge segrete, snorkeling, yacht e itinerari esclusivi',
            en: 'Luxury Thailand travel showcase: secret beaches, private yacht tours, snorkeling & curated escapes',
            es: 'Viajes de lujo a Tailandia: playas secretas, yates privados, snorkel e itinerarios exclusivos',
            th: 'พอร์ทัลท่องเที่ยวไทยระดับลักชัวรี: ชายหาดลับ ดำน้ำตื้น ทัวร์เรือยอชต์ และเส้นทางเอ็กซ์คลูซีฟ'
        }
    },
    {
        id: 'nena',
        title: 'Nena & Aerial Arts',
        icon: '✨',
        category: 'showcase',
        badge: 'grivetto.eu',
        badgeType: 'showcase',
        url: 'https://nena.grivetto.eu/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Selvanea',
                url: 'https://nena.grivetto.eu/',
                tooltip: 'V1 — Selvanea Artvintage & spazio creativo Nena'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Aerial Arts',
                url: 'https://nena99.grivetto.eu/',
                tooltip: 'V2 — Aura Aerial Arts: aerial silk training & performance'
            }
        ],
        desc: {
            it: 'Spazio creativo Selvanea Artvintage e portfolio Aura Aerial Arts',
            en: 'Selvanea Artvintage creative space & Aura Aerial Arts performance showcase',
            es: 'Espacio creativo Selvanea Artvintage y portfolio Aura Aerial Arts',
            th: 'พื้นที่สร้างสรรค์ Selvanea Artvintage และโชว์เคสศิลปะผ้าแพร Aura Aerial Arts'
        }
    },
    {
        id: 'redlight_showcase',
        title: 'Isabella — Private Concept',
        icon: '🌹',
        category: 'showcase',
        badge: '18+ Concept',
        badgeType: 'showcase',
        url: 'https://redlight.grivetto.eu/',
        featured: false,
        desc: {
            it: 'Concept luxury showcase con age-gate 18+, estetica dark editorial e area riservata',
            en: 'Luxury private showcase concept featuring 18+ age-gate & dark editorial aesthetic',
            es: 'Concepto showcase privado de lujo con control 18+ y estética editorial oscura',
            th: 'คอนเซปต์เว็บไซต์โชว์เคสหรูโทนดาร์กเอดิทอเรียลพร้อมระบบยืนยันอายุ 18+'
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
        id: 'cloud',
        label: {
            it: 'Cloud Run',
            en: 'Cloud Run',
            es: 'Cloud Run',
            th: 'Cloud Run'
        },
        icon: '🪟'
    },
    {
        id: 'restaurants',
        label: {
            it: 'Ristoranti',
            en: 'Restaurants',
            es: 'Restaurantes',
            th: 'ร้านอาหาร'
        },
        icon: '🍽️'
    },
    {
        id: 'beauty',
        label: {
            it: 'Bellezza',
            en: 'Beauty',
            es: 'Belleza',
            th: 'ความงาม'
        },
        icon: '💆‍♀️'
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

const isCloudRunProject = (p) =>
    p.migrated === true ||
    /run\.app|netlify\.app/.test(p.url || '') ||
    (p.variants || []).some((v) => /run\.app|netlify\.app/.test(v.url || ''));

const RESTAURANT_GROUPS = [
    {
        id: 'custom',
        icon: '🍽️',
        shortLabel: {
            it: 'Siti Su Misura',
            en: 'Custom Sites',
            es: 'Sitios a Medida',
            th: 'เว็บไซต์เฉพาะแบรนด์'
        },
        heading: {
            it: 'Siti Ristoranti & Concept Su Misura',
            en: 'Custom Restaurant Sites & Concepts',
            es: 'Sitios de Restaurantes y Conceptos a Medida',
            th: 'เว็บไซต์ร้านอาหารและคอนเซ็ปต์เฉพาะแบรนด์'
        }
    },
    {
        id: 'omar_concept',
        icon: '🍕',
        collapsible: true,
        shortLabel: {
            it: 'Concept "Pizza da Omar"',
            en: '"Pizza da Omar" Concept',
            es: 'Concepto "Pizza da Omar"',
            th: 'คอนเซ็ปต์ "Pizza da Omar"'
        },
        heading: {
            it: 'App Delivery — Concept "Pizza da Omar"',
            en: 'Delivery Apps — "Pizza da Omar" Concept',
            es: 'Apps Delivery — Concepto "Pizza da Omar"',
            th: 'เว็บแอปเดลิเวอรี — คอนเซ็ปต์ "Pizza da Omar"'
        }
    }
];

function ProjectCard({ proj, lang }) {
    const description = proj.desc[lang] || proj.desc.en;
    const hasVariants = Array.isArray(proj.variants) && proj.variants.length > 0;
    const variantsLabel =
        lang === 'it' ? 'Versioni:' : lang === 'es' ? 'Versiones:' : lang === 'th' ? 'เวอร์ชัน:' : 'Versions:';

    const cardInner = (
        <>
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
        </>
    );

    if (hasVariants) {
        return (
            <motion.div
                layout
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="wps-card wps-card-has-variants"
            >
                <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wps-card-main-link"
                >
                    {cardInner}
                </a>
                <div className="wps-card-variants" role="group" aria-label={`${proj.title} ${variantsLabel}`}>
                    <span className="wps-variants-label">{variantsLabel}</span>
                    <div className="wps-variants-pills">
                        {proj.variants.map((v) => (
                            <a
                                key={v.id}
                                href={v.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="wps-variant-pill"
                                title={v.tooltip || `${proj.title} ${v.code}`}
                            >
                                <span className="wps-variant-code">{v.code}</span>
                                {v.sub && <span className="wps-variant-sub">{v.sub}</span>}
                                <span className="wps-variant-arrow">↗</span>
                            </a>
                        ))}
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.a
            layout
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            href={proj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="wps-card"
        >
            {cardInner}
        </motion.a>
    );
}

export default function WebProjectsShowcase() {
    const { language } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [restaurantSubGroup, setRestaurantSubGroup] = useState('all');
    const [isExpanded, setIsExpanded] = useState(false);
    const [showAllOmarConcept, setShowAllOmarConcept] = useState(false);

    const lang = useMemo(() => {
        if (['it', 'en', 'es', 'th'].includes(language)) return language;
        return 'en';
    }, [language]);

    const restaurantProjects = useMemo(
        () => PROJECTS_DATA.filter((p) => p.category === 'restaurants'),
        []
    );

    const counts = useMemo(() => ({
        all: PROJECTS_DATA.length,
        cloud: PROJECTS_DATA.filter(isCloudRunProject).length,
        restaurants: restaurantProjects.length,
        beauty: PROJECTS_DATA.filter((p) => p.category === 'beauty').length,
        ai: PROJECTS_DATA.filter((p) => p.category === 'ai').length,
        business: PROJECTS_DATA.filter((p) => p.category === 'business').length,
        showcase: PROJECTS_DATA.filter((p) => p.category === 'showcase').length
    }), [restaurantProjects]);

    const subGroupCounts = useMemo(() => {
        const map = { all: restaurantProjects.length };
        for (const g of RESTAURANT_GROUPS) {
            map[g.id] = restaurantProjects.filter((p) => p.subGroup === g.id).length;
        }
        return map;
    }, [restaurantProjects]);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === 'all') {
            if (isExpanded) return PROJECTS_DATA;
            const curated = PROJECTS_DATA.filter((p) => p.defaultFeatured);
            return curated.length >= 8 ? curated.slice(0, 8) : PROJECTS_DATA.slice(0, 8);
        }
        if (selectedCategory === 'cloud') {
            return PROJECTS_DATA.filter(isCloudRunProject);
        }
        if (selectedCategory === 'restaurants') {
            if (restaurantSubGroup === 'all') return restaurantProjects;
            return restaurantProjects.filter((p) => p.subGroup === restaurantSubGroup);
        }
        return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
    }, [selectedCategory, restaurantSubGroup, isExpanded, restaurantProjects]);

    const toggleText = isExpanded
        ? (lang === 'it' ? 'Mostra Meno ▲' : lang === 'es' ? 'Mostrar Menos ▲' : lang === 'th' ? 'ย่อลง ▲' : 'Show Less ▲')
        : (lang === 'it'
            ? `Mostra Tutti i ${PROJECTS_DATA.length} Progetti ▼`
            : lang === 'es'
                ? `Ver los ${PROJECTS_DATA.length} Proyectos ▼`
                : lang === 'th'
                    ? `ดูทั้ง ${PROJECTS_DATA.length} โครงการ ▼`
                    : `Show All ${PROJECTS_DATA.length} Projects ▼`);

    const restaurantsCtaText = lang === 'it'
        ? `🍽️ Sezione Ristoranti (${counts.restaurants}) →`
        : lang === 'es'
            ? `🍽️ Sección Restaurantes (${counts.restaurants}) →`
            : lang === 'th'
                ? `🍽️ หมวดร้านอาหาร (${counts.restaurants}) →`
                : `🍽️ Restaurants Section (${counts.restaurants}) →`;

    const allSubLabel = lang === 'it' ? 'Tutti' : lang === 'es' ? 'Todos' : lang === 'th' ? 'ทั้งหมด' : 'All';

    return (
        <div className="web-projects-showcase" style={{ position: 'relative', zIndex: 10 }}>
            {/* Main Category Filter Chips */}
            <div className="wps-filter-tabs">
                {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    const count = counts[cat.id];
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            className={`wps-tab-btn ${active ? 'active' : ''}`}
                            onClick={() => {
                                setSelectedCategory(cat.id);
                                if (cat.id === 'restaurants') {
                                    setRestaurantSubGroup('all');
                                }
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

            {/* Dedicated Restaurants Sub-Filters */}
            {selectedCategory === 'restaurants' && (
                <div className="wps-subfilter-tabs" role="tablist" aria-label="Restaurant cuisines">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={restaurantSubGroup === 'all'}
                        className={`wps-subtab-btn ${restaurantSubGroup === 'all' ? 'active' : ''}`}
                        onClick={() => setRestaurantSubGroup('all')}
                    >
                        <span>🍽️</span>
                        <span>{allSubLabel}</span>
                        <span className="wps-tab-count">{subGroupCounts.all}</span>
                    </button>
                    {RESTAURANT_GROUPS.map((grp) => (
                        <button
                            key={grp.id}
                            type="button"
                            role="tab"
                            aria-selected={restaurantSubGroup === grp.id}
                            className={`wps-subtab-btn ${restaurantSubGroup === grp.id ? 'active' : ''}`}
                            onClick={() => setRestaurantSubGroup(grp.id)}
                        >
                            <span>{grp.icon}</span>
                            <span>{grp.shortLabel[lang] || grp.shortLabel.en}</span>
                            <span className="wps-tab-count">{subGroupCounts[grp.id]}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Grouped Restaurants View (when Ristoranti -> Tutti) */}
            {selectedCategory === 'restaurants' && restaurantSubGroup === 'all' ? (
                <div className="wps-grouped-container">
                    {RESTAURANT_GROUPS.map((grp) => {
                        const groupItems = restaurantProjects.filter((p) => p.subGroup === grp.id);
                        if (groupItems.length === 0) return null;
                        const isOmarCollapsed = grp.collapsible && !showAllOmarConcept;
                        const visibleItems = isOmarCollapsed
                            ? groupItems.filter((p) => p.isConceptLead || p.id === 'pizza_da_omar')
                            : groupItems;
                        const hiddenCount = groupItems.length - visibleItems.length;
                        const omarToggleLabel = showAllOmarConcept
                            ? (lang === 'it'
                                ? 'Mostra solo Pizza da Omar ▲'
                                : lang === 'es'
                                    ? 'Mostrar solo Pizza da Omar ▲'
                                    : lang === 'th'
                                        ? 'แสดงเฉพาะ Pizza da Omar ▲'
                                        : 'Show only Pizza da Omar ▲')
                            : (lang === 'it'
                                ? `Mostra tutte le ${groupItems.length} declinazioni (+${hiddenCount}) ▼`
                                : lang === 'es'
                                    ? `Ver las ${groupItems.length} variantes (+${hiddenCount}) ▼`
                                    : lang === 'th'
                                        ? `ดูทั้ง ${groupItems.length} ร้าน (+${hiddenCount}) ▼`
                                        : `Show all ${groupItems.length} variants (+${hiddenCount}) ▼`);

                        return (
                            <div key={grp.id} className="wps-group-section">
                                <div className="wps-group-heading">
                                    <span className="wps-group-icon">{grp.icon}</span>
                                    <span className="wps-group-title">{grp.heading[lang] || grp.heading.en}</span>
                                    <span className="wps-group-count">{groupItems.length}</span>
                                    {grp.collapsible && (
                                        <button
                                            type="button"
                                            className="wps-group-toggle-btn"
                                            onClick={() => setShowAllOmarConcept((prev) => !prev)}
                                        >
                                            {omarToggleLabel}
                                        </button>
                                    )}
                                </div>
                                <div className="wps-grid">
                                    {visibleItems.map((proj) => (
                                        <ProjectCard key={proj.id} proj={proj} lang={lang} />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                /* Standard Grid View */
                <motion.div layout className="wps-grid">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((proj) => (
                            <ProjectCard key={proj.id} proj={proj} lang={lang} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}

            {/* Expand / Collapse + Quick Jump to Restaurants (on 'all' tab) */}
            {selectedCategory === 'all' && (
                <div className="wps-expand-wrapper">
                    <button
                        type="button"
                        className="wps-expand-btn"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        <span>{toggleText}</span>
                    </button>
                    <button
                        type="button"
                        className="wps-expand-btn wps-expand-btn-restaurants"
                        onClick={() => {
                            setSelectedCategory('restaurants');
                            setRestaurantSubGroup('all');
                            setIsExpanded(true);
                        }}
                    >
                        <span>{restaurantsCtaText}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
