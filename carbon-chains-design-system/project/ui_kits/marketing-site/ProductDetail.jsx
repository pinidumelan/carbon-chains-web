/* global React */
const { useState } = React;

function ProductDetail({ product, onBack }) {
  const p = product || { id: 'studlink-r4', tag: 'CC-SLC-R4', title: 'STUD-LINK CHAIN', grade: 'R4', sub: 'Ø 26 – 162 mm', mbl: '19,860 kN' };
  const rows = [
    ['Ø 26', '660',    '462',    '14.97', 'R4'],
    ['Ø 32', '1,000',  '700',    '22.62', 'R4'],
    ['Ø 38', '1,400',  '980',    '31.88', 'R4'],
    ['Ø 46', '2,070',  '1,450',  '46.94', 'R4'],
    ['Ø 56', '3,090',  '2,160',  '69.60', 'R4'],
    ['Ø 64', '4,070',  '2,850',  '90.75', 'R4'],
    ['Ø 76', '5,890',  '4,120',  '128.40', 'R4'],
    ['Ø 90', '8,000',  '5,600',  '180.36', 'R4'],
    ['Ø 102', '10,400','7,280',  '231.20', 'R4'],
    ['Ø 120', '14,900','10,430', '320.40', 'R4'],
    ['Ø 142', '19,860','13,900', '450.84', 'R4'],
  ];
  return (
    <section style={{ background: '#F4F1EA', padding: '32px 32px 80px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <a onClick={onBack} style={{ cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5C6670', textDecoration: 'none' }}>← Catalogue / {p.title}</a>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, marginTop: 24 }}>
          <div>
            <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg, #181A20 0%, #3A4148 50%, #5C6670 100%)', position: 'relative', overflow: 'hidden', border: '1px solid #B3B9C0' }}>
              <div style={{ position:'absolute', inset:0, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 14px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 1px, transparent 1px 9px)' }}></div>
              <div style={{ position:'absolute', bottom:16, left:16, color:'#F4F1EA', fontFamily:'var(--font-mono)', fontSize:11, letterSpacing:'0.14em' }}>FIG. 1 — STUD LINK · {p.grade}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginTop: 16 }}>
              {[1,2,3,4].map(i => (
                <div key={i} style={{ aspectRatio: '1', background: `linear-gradient(135deg, #${i%2 ? '22262E' : '3A4148'} 0%, #5C6670 100%)`, border: '1px solid #B3B9C0' }}/>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <Stamp k="GRADE" v={p.grade} accent/>
              <Stamp k="STANDARD" v="IACS W22"/>
              <Stamp k="CERT" v="DNV TA"/>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 56, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.025em', lineHeight: 0.92, margin: '8px 0' }}>{p.title}</h1>
            <p style={{ fontSize: 17, lineHeight: 1.45, color: '#0F1115', maxWidth: 520, marginTop: 12 }}>
              Forged from quenched &amp; tempered alloy steel. Hot-dip galvanised. Proof tested and individually serialised. Supplied with full IACS W22 certification.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button style={{ background: '#E07A1F', color: '#0F1115', border: 0, padding: '14px 22px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', boxShadow: '0 2px 0 0 #0F1115', cursor: 'pointer' }}>Request a quote →</button>
              <button style={{ background: 'transparent', color: '#0F1115', border: '2px solid #0F1115', padding: '12px 22px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Download PDF spec</button>
            </div>
            <div style={{ borderTop: '2px solid #0F1115', marginTop: 32, paddingTop: 16 }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5C6670', marginBottom: 12 }}>Type approval</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
                {['DNV','ABS','LR','BV','CCS','KR','NK','RINA'].map(a => (
                  <div key={a} style={{ border: '1px solid #B3B9C0', padding: '8px 10px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#0F1115' }}>{a}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* spec table */}
        <div style={{ marginTop: 48 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '2px solid #0F1115', paddingBottom: 12, marginBottom: 0 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.015em', margin: 0 }}>Dimensional &amp; load data</h3>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#5C6670' }}>Table A · per IACS W22</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #0F1115' }}>
                {['Size · Ø mm','MBL · kN','Proof · kN','Mass · kg/m','Grade'].map((h, i) => (
                  <th key={h} style={{ textAlign: i === 0 ? 'left' : 'right', padding: '10px 12px', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ background: i % 2 ? '#ECE7DC' : 'transparent', borderBottom: '1px solid #D6DADE' }}>
                  {r.map((c, j) => (
                    <td key={j} style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: 13, fontVariantNumeric: 'tabular-nums', textAlign: j === 0 ? 'left' : 'right' }}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Stamp({ k, v, accent }) {
  return (
    <div style={{ border: '2px solid #0F1115', padding: '8px 12px', background: accent ? '#E07A1F' : 'transparent' }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#0F1115' }}>{k}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, lineHeight: 1, color: '#0F1115' }}>{v}</div>
    </div>
  );
}

function DealerLocator() {
  const dealers = [
    { city: 'ROTTERDAM', country: 'NL', dist: '0 km', tag: 'WORKS' },
    { city: 'HAMBURG', country: 'DE', dist: '430 km', tag: 'DEPOT' },
    { city: 'SINGAPORE', country: 'SG', dist: '10,860 km', tag: 'AGENT' },
    { city: 'HOUSTON', country: 'US', dist: '8,420 km', tag: 'AGENT' },
    { city: 'BUSAN', country: 'KR', dist: '9,100 km', tag: 'AGENT' },
    { city: 'TYNE', country: 'UK', dist: '630 km', tag: 'WORKS' },
  ];
  return (
    <section style={{ background: '#F4F1EA', padding: '64px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ borderBottom: '2px solid #0F1115', paddingBottom: 16, marginBottom: 32 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5C6670' }}>§04 · Network</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 0.95, margin: '6px 0 0' }}>Dealers &amp; depots</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 32 }}>
          {/* Map placeholder */}
          <div style={{ background: '#0E2A47', position: 'relative', aspectRatio: '16/10', border: '1px solid #0F1115' }}>
            <div style={{ position:'absolute', inset:0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 24px)' }}></div>
            {/* dots */}
            {[
              ['38%','42%'],['42%','38%'],['72%','46%'],['28%','60%'],['78%','58%'],['40%','40%']
            ].map(([l,t], i) => (
              <div key={i} style={{ position: 'absolute', left: l, top: t, width: 10, height: 10, background: '#E07A1F', border: '2px solid #F4F1EA' }}/>
            ))}
            <div style={{ position: 'absolute', bottom: 12, left: 12, color: '#F4F1EA', fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em' }}>FIG. 3 — GLOBAL NETWORK · 28 POINTS</div>
          </div>
          <div>
            <div style={{ borderTop: '1px solid #0F1115' }}>
              {dealers.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '12px 4px', borderBottom: '1px solid #B3B9C0' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 900, textTransform: 'uppercase', lineHeight: 1 }}>{d.city} <span style={{ color: '#5C6670', fontSize: 13 }}>· {d.country}</span></div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#5C6670', marginTop: 4 }}>{d.tag}</div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#0F1115', fontVariantNumeric: 'tabular-nums' }}>{d.dist}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.ProductDetail = ProductDetail;
window.DealerLocator = DealerLocator;
