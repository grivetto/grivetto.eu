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
        url: 'https://vetraio-arcangeli-1001602950918.europe-west1.run.app/',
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
        url: 'https://atrio-1001602950918.europe-west1.run.app/',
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
    // RISTORANTI — Pizzerie & Cucina Italiana (10)
    // =========================================================================
    {
        id: 'radice_torino',
        title: 'RADICE — Fine Dining',
        icon: '🌿',
        category: 'restaurants',
        subGroup: 'italiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://radice-631255852704.europe-west8.run.app/',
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
        id: 'da_pecchia',
        title: 'Da Pecchia',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'italiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://da-pecchia-ytf6xys54q-ew.a.run.app/',
        featured: true,
        defaultFeatured: true,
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
        subGroup: 'italiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://la-margherita-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'italiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://baita-dei-7-nani-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'italiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://da-irene-ytf6xys54q-ew.a.run.app/',
        featured: true,
        desc: {
            it: 'Pizzeria Da Irene a Torino: pizza a lunga lievitazione, vassoio online e consegna calda',
            en: 'Pizzeria Da Irene in Turin: long-fermentation pizza, online tray & hot home delivery',
            es: 'Pizzeria Da Irene en Turín: pizza de larga fermentación, pedido online y entrega caliente',
            th: 'Pizzeria Da Irene ตูริน: พิซซ่าแป้งหมักนาน สั่งออนไลน์และจัดส่งร้อนถึงบ้าน'
        }
    },
    {
        id: 'ortiga_ristorante',
        title: 'Ortiga — Ristorante Pizzeria',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'italiani',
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
        id: 'du_cesari',
        title: 'Dù Cesari',
        icon: '🍷',
        category: 'restaurants',
        subGroup: 'italiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://ducesari-redesign-1001602950918.europe-west8.run.app/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Redesign',
                url: 'https://ducesari-redesign-1001602950918.europe-west8.run.app/',
                tooltip: 'V1 — Proposta Redesign trattoria romana Dù Cesari (Torino e Lissone)'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Dark & Gold',
                url: 'https://ducesari-177793533760.europe-west1.run.app/',
                tooltip: 'V2 — Concept Dark & Gold per Dù Cesari (Torino e Lissone)'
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
        id: 'campanella_delivery',
        title: 'Campanella — Delivery',
        icon: '🥙',
        category: 'restaurants',
        subGroup: 'italiani',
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
        id: 'pizza_da_omar',
        title: 'Pizza da Omar',
        icon: '🍕',
        category: 'restaurants',
        subGroup: 'italiani',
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
        id: 'ristorante',
        title: 'Ristorante Gourmet',
        icon: '🍽️',
        category: 'restaurants',
        subGroup: 'italiani',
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

    // =========================================================================
    // RISTORANTI — Indiani (9)
    // =========================================================================
    {
        id: 'gandhi',
        title: 'Gandhi',
        icon: '🍛',
        category: 'restaurants',
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://gandhi-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://shri-ganesh-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://zaika-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://jaipur-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://karmacola-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://taj-mahal-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://dawat-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://haveli-ytf6xys54q-ew.a.run.app/',
        featured: true,
        desc: {
            it: 'Haveli Ristorante Indiano a Torino: menù tradizionale, tandoori e consegna rapida a casa',
            en: 'Haveli Indian Restaurant in Turin: traditional menu, tandoori & fast home delivery',
            es: 'Haveli Restaurante Indio en Turín: menú tradicional, tandoori y entrega rápida a casa',
            th: 'Haveli ร้านอาหารอินเดียตูริน: เมนูดั้งเดิม ทันดูรี และบริการจัดส่งด่วนถึงบ้าน'
        }
    },
    {
        id: 'namaste_india',
        title: 'Namaste India',
        icon: '🪷',
        category: 'restaurants',
        subGroup: 'indiani',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://namaste-redesign-631255852704.europe-west8.run.app/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'Sito',
                url: 'https://namaste-redesign-631255852704.europe-west8.run.app/',
                tooltip: 'V1 — Sito ristorante redesign Namaste (Corso Monte Cucco 26/B, Torino)'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Ordini',
                url: 'https://namaste-india-ytf6xys54q-ew.a.run.app/',
                tooltip: 'V2 — Web app ordini online e consegna diretta Namaste India'
            },
            {
                id: 'v3',
                code: 'V3',
                sub: 'Delivery',
                url: 'https://namaste-india-1001602950918.europe-west1.run.app/',
                tooltip: 'V3 — Edizione Delivery con checkout e tracking ordine'
            }
        ],
        desc: {
            it: 'Cucina indiana a Torino dal 2003 (Corso Monte Cucco 26/B): sito ristorante e web app ordini a domicilio',
            en: 'Authentic Indian restaurant in Turin since 2003: dining showcase & online home-delivery ordering apps',
            es: 'Cocina india en Turín desde 2003: web del restaurante y aplicaciones de pedidos a domicilio',
            th: 'ร้านอาหารอินเดียแท้ในตูรินตั้งแต่ปี 2003: เว็บไซต์ร้านและระบบสั่งอาหารเดลิเวอรีออนไลน์'
        }
    },

    // =========================================================================
    // RISTORANTI — Burger, Sushi & Cucine dal Mondo (6)
    // =========================================================================
    {
        id: 'east_asian_kitchen',
        title: 'East Asian Kitchen',
        icon: '🥢',
        category: 'restaurants',
        subGroup: 'mondo',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://east-asian-kitchen-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'mondo',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://qualeaty-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'mondo',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://ritual-brasileiro-ytf6xys54q-ew.a.run.app/',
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
        subGroup: 'mondo',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://taiyo-sushi-ytf6xys54q-ew.a.run.app/',
        featured: true,
        defaultFeatured: true,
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
        subGroup: 'mondo',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://rock-burger-ytf6xys54q-ew.a.run.app/',
        featured: true,
        desc: {
            it: 'Rock Burger Torino: burger artigianali, patatine croccanti e panini caldi a domicilio',
            en: 'Rock Burger Turin: handcrafted burgers, crispy fries & hot sandwiches home delivery',
            es: 'Rock Burger Turín: hamburguesas artesanas, patatas crujientes y bocadillos a domicilio',
            th: 'Rock Burger ตูริน: เบอร์เกอร์ทำมือ เฟรนช์ฟรายส์กรอบ และแซนด์วิชร้อนเดลิเวอรี'
        }
    },
    {
        id: 'thay',
        title: 'Thay Street Food',
        icon: '🍜',
        category: 'restaurants',
        subGroup: 'mondo',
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

    // =========================================================================
    // RISTORANTI — Demo, Configuratore & AI Ristorazione (2)
    // =========================================================================
    {
        id: 'risto_generico_demo',
        title: 'Il Tuo Ristorante (Suite)',
        icon: '🍝',
        category: 'restaurants',
        subGroup: 'suite',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://risto-generico-1001602950918.europe-west1.run.app/',
        featured: true,
        variants: [
            {
                id: 'v1',
                code: 'V1',
                sub: 'App Ordini',
                url: 'https://risto-generico-1001602950918.europe-west1.run.app/',
                tooltip: 'V1 — Demo web app ordinazioni ristorante con menù, carrello e consegna'
            },
            {
                id: 'v2',
                code: 'V2',
                sub: 'Personalizza',
                url: 'https://risto-generico-1001602950918.europe-west1.run.app/personalizza',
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
        id: 'ristoai',
        title: 'RistoAI',
        icon: '👨‍🍳',
        category: 'restaurants',
        subGroup: 'suite',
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

    // =========================================================================
    // ALTRI PROGETTI — AI & Cloud, Business & Servizi, Showcase & Web
    // =========================================================================
    {
        id: 'teoriab',
        title: 'TeoriaB — Quiz Patente',
        icon: '🚗',
        category: 'business',
        badge: 'Cloud Run',
        badgeType: 'cloud',
        url: 'https://teoriab-631255852704.europe-west8.run.app/',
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

const RESTAURANT_GROUPS = [
    {
        id: 'italiani',
        icon: '🍕',
        shortLabel: {
            it: 'Pizzerie & Italiani',
            en: 'Pizza & Italian',
            es: 'Pizzerías e Italianos',
            th: 'พิซซ่าและอิตาเลียน'
        },
        heading: {
            it: 'Pizzerie & Cucina Italiana',
            en: 'Pizzerias & Italian Cuisine',
            es: 'Pizzerías y Cocina Italiana',
            th: 'ร้านพิซซ่าและอาหารอิตาเลียน'
        }
    },
    {
        id: 'indiani',
        icon: '🍛',
        shortLabel: {
            it: 'Indiani',
            en: 'Indian',
            es: 'Indios',
            th: 'อาหารอินเดีย'
        },
        heading: {
            it: 'Ristoranti Indiani',
            en: 'Indian Restaurants',
            es: 'Restaurantes Indios',
            th: 'ร้านอาหารอินเดีย'
        }
    },
    {
        id: 'mondo',
        icon: '🍣',
        shortLabel: {
            it: 'Burger, Sushi & Mondo',
            en: 'Burgers, Sushi & World',
            es: 'Burgers, Sushi y Mundo',
            th: 'เบอร์เกอร์ ซูชิ & นานาชาติ'
        },
        heading: {
            it: 'Burger, Sushi & Cucine dal Mondo',
            en: 'Burgers, Sushi & World Cuisines',
            es: 'Burgers, Sushi y Cocinas del Mundo',
            th: 'เบอร์เกอร์ ซูชิ และอาหารนานาชาติ'
        }
    },
    {
        id: 'suite',
        icon: '🎛️',
        shortLabel: {
            it: 'Demo & AI',
            en: 'Demo & AI',
            es: 'Demo e IA',
            th: 'เดโม & AI'
        },
        heading: {
            it: 'Suite, Configuratore & AI Ristorazione',
            en: 'Suite, Configurator & Restaurant AI',
            es: 'Suite, Configurador e IA Hostelería',
            th: 'ชุดเครื่องมือปรับแต่งและ AI ร้านอาหาร'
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
        restaurants: restaurantProjects.length,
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
                        return (
                            <div key={grp.id} className="wps-group-section">
                                <div className="wps-group-heading">
                                    <span className="wps-group-icon">{grp.icon}</span>
                                    <span className="wps-group-title">{grp.heading[lang] || grp.heading.en}</span>
                                    <span className="wps-group-count">{groupItems.length}</span>
                                </div>
                                <div className="wps-grid">
                                    {groupItems.map((proj) => (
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
