import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const CONTENT = {
  it: {
    title: 'Informativa privacy e cookie',
    updated: 'Ultimo aggiornamento: 18 dicembre 2026',
    intro: 'Questa informativa descrive come vengono trattati i dati personali quando visiti www.grivetto.eu, ai sensi del Regolamento (UE) 2016/679 (GDPR). È un testo informativo di sintesi, da far rivedere a un professionista prima di considerarlo definitivo.',
    sections: [
      {
        h: 'Titolare del trattamento',
        p: ['Sergio Grivetto, Torino (Italia). Contatto: sergio@grivetto.eu.'],
      },
      {
        h: 'Finalità e base giuridica',
        p: [
          'Il sito è un portfolio informativo e non raccoglie dati per finalità commerciali o di profilazione.',
          'Statistiche di visita: usiamo Google Analytics 4 (ID G-VYHFV0QQPJ) solo se acconsenti. Base giuridica: consenso (art. 6.1.a GDPR). Senza consenso GA4 non raccoglie dati.',
          'Cookie tecnici: necessari al funzionamento del sito e dell\'area /menu (es. cookie di sessione dell\'area menu). Base giuridica: necessità tecnica (art. 6.1.b/f GDPR).',
        ],
      },
      {
        h: 'Cookie e memorizzazioni locali',
        p: [
          'Google Analytics: cookie _ga e _ga_* (durata fino a 13 mesi), impostati solo dopo il consenso.',
          'grivetto_menu_admin: cookie tecnico dell\'area /menu (30 giorni), solo se usi il pannello del menu.',
          'grivetto-consent: preferenza di consenso salvata in localStorage del browser (non è un cookie e non viene inviata al server).',
        ],
      },
      {
        h: 'Fornitori e trasferimento dei dati',
        p: [
          'Google Ireland Ltd. / Google LLC (Google Analytics). Il trasferimento verso gli Stati Uniti avviene sulla base delle clausole contrattuali standard della Commissione UE.',
          'Il sito è ospitato su Aruba S.p.A. (Italia) e protetto da Cloudflare, Inc.',
        ],
      },
      {
        h: 'Conservazione',
        p: ['I dati di statistica sono conservati per 14 mesi (impostazione GA4). La preferenza di consenso resta nel browser fino a quando non la cancelli.'],
      },
      {
        h: 'I tuoi diritti',
        p: [
          'Puoi chiedere accesso, rettifica, cancellazione, limitazione, opposizione e portabilità dei dati, e revocare il consenso in qualsiasi momento, scrivendo a sergio@grivetto.eu.',
          'Puoi proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
        ],
      },
      {
        h: 'Revoca del consenso',
        p: ['Puoi cambiare idea in qualsiasi momento con il link "Gestisci cookie" nel footer del sito, oppure cancellando i dati del sito dalle impostazioni del browser.'],
      },
    ],
  },
  en: {
    title: 'Privacy and cookie notice',
    updated: 'Last updated: 18 December 2026',
    intro: 'This notice explains how personal data is processed when you visit www.grivetto.eu, under Regulation (EU) 2016/679 (GDPR). It is a summary for information purposes, to be reviewed by a professional before being considered final.',
    sections: [
      {
        h: 'Data controller',
        p: ['Sergio Grivetto, Turin (Italy). Contact: sergio@grivetto.eu.'],
      },
      {
        h: 'Purposes and legal basis',
        p: [
          'This is an informational portfolio and does not collect data for commercial or profiling purposes.',
          'Visit statistics: we use Google Analytics 4 (ID G-VYHFV0QQPJ) only with your consent. Legal basis: consent (Art. 6.1.a GDPR). Without consent GA4 does not collect data.',
          'Essential cookies: required for the site and the /menu area to work (e.g. the menu area session cookie). Legal basis: technical necessity (Art. 6.1.b/f GDPR).',
        ],
      },
      {
        h: 'Cookies and local storage',
        p: [
          'Google Analytics: _ga and _ga_* cookies (up to 13 months), set only after consent.',
          'grivetto_menu_admin: technical cookie for the /menu area (30 days), only if you use the menu panel.',
          'grivetto-consent: consent preference stored in the browser localStorage (not a cookie, not sent to the server).',
        ],
      },
      {
        h: 'Processors and data transfers',
        p: [
          'Google Ireland Ltd. / Google LLC (Google Analytics). Transfers to the United States rely on the EU Commission standard contractual clauses.',
          'The site is hosted by Aruba S.p.A. (Italy) and protected by Cloudflare, Inc.',
        ],
      },
      {
        h: 'Retention',
        p: ['Analytics data is retained for 14 months (GA4 setting). The consent preference stays in your browser until you clear it.'],
      },
      {
        h: 'Your rights',
        p: [
          'You may request access, rectification, erasure, restriction, objection and portability of your data, and withdraw consent at any time, by writing to sergio@grivetto.eu.',
          'You may lodge a complaint with the Italian data protection authority (www.garanteprivacy.it).',
        ],
      },
      {
        h: 'Withdrawing consent',
        p: ['You can change your mind at any time via the "Manage cookies" link in the site footer, or by clearing the site data in your browser settings.'],
      },
    ],
  },
};

const Privacy = ({ onNavigate }) => {
  const { language } = useLanguage();
  const c = CONTENT[language] || CONTENT.en;
  return (
    <div className="container" style={{ padding: '4rem 0', maxWidth: 820, margin: '0 auto' }}>
      <h1>{c.title}</h1>
      <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>{c.updated}</p>
      <p style={{ marginTop: '1.2rem' }}>{c.intro}</p>
      {c.sections.map((s, i) => (
        <section key={i} style={{ marginTop: '1.6rem' }}>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{s.h}</h2>
          {s.p.map((t, j) => (
            <p key={j} style={{ marginBottom: '0.6rem', lineHeight: 1.6 }}>{t}</p>
          ))}
        </section>
      ))}
      <p style={{ marginTop: '2rem' }}>
        <button type="button" className="btn-primary" onClick={() => onNavigate('home')}>← Home</button>
      </p>
    </div>
  );
};

export default Privacy;
