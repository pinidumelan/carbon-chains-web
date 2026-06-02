/* global React */
const { useState } = React;

function TopBar({ onNav, current }) {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'specs', label: 'Spec library' },
    { id: 'about', label: 'About' },
    { id: 'dealers', label: 'Dealers' },
  ];
  return (
    <header style={{
      background: '#0F1115',
      color: '#F4F1EA',
      padding: '0 32px',
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '4px solid #DA5B0B',
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      <a onClick={() => onNav('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', height: 28 }}>
        <img src="../../assets/logo-carbon-chains-reverse.svg" style={{ height: 22, display: 'block' }} alt="Carbon Chains"/>
      </a>
      <nav style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {items.map(it => (
          <a key={it.id} onClick={() => onNav(it.id)}
            style={{
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: current === it.id ? '#DA5B0B' : '#F4F1EA',
              textDecoration: 'none',
              paddingBottom: 4,
              borderBottom: current === it.id ? '2px solid #DA5B0B' : '2px solid transparent',
            }}>{it.label}</a>
        ))}
        <button onClick={() => onNav('quote')} style={{
          background: '#DA5B0B', color: '#0F1115', border: 0,
          padding: '12px 18px',
          fontFamily: 'var(--font-sans)',
          fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
          boxShadow: '0 2px 0 0 #F4F1EA',
          cursor: 'pointer', borderRadius: 0,
        }}>Request a quote →</button>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{
      background: '#0F1115',
      color: '#F4F1EA',
      padding: '48px 32px 28px',
      borderTop: '4px solid #DA5B0B',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
          <img src="../../assets/logo-carbon-chains-reverse.svg" style={{ height: 24, marginBottom: 16 }} alt=""/>
          <p style={{ color: '#8A939C', fontSize: 13, lineHeight: 1.5, maxWidth: 320, margin: 0 }}>
            Forged marine anchor chains and anchors. Tyne &amp; Rotterdam works. Type approved DNV, ABS, LR, BV, CCS, KR, NK.
          </p>
        </div>
        {[
          { h: 'Products', items: ['Stud-link chain', 'Open-link chain', 'Stockless anchors', 'High-holding anchors', 'Shackles & accessories'] },
          { h: 'Resources', items: ['Spec library', 'Certification', 'Material test reports', 'Inspection schedule'] },
          { h: 'Contact', items: ['+44 191 555 0190', 'sales@carbonchains.co', 'Tyne Works, UK', 'Rotterdam Yard, NL'] },
        ].map((col, i) => (
          <div key={i}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8A939C', marginBottom: 12 }}>{col.h}</div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {col.items.map(x => <li key={x} style={{ fontSize: 13, color: '#F4F1EA' }}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: '1px solid #22262E', marginTop: 36, paddingTop: 16, display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#5C6670' }}>
        <span>© 2026 Carbon Chains Ltd · Reg. UK 04829110</span>
        <span>ISO 9001 · IACS W22 · DNV TA 18-0992</span>
      </div>
    </footer>
  );
}

window.TopBar = TopBar;
window.Footer = Footer;
