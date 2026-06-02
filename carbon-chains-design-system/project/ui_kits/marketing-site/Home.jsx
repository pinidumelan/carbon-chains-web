/* global React */
const { useState } = React;

function Hero() {
  return (
    <section style={{ background: '#0F1115', color: '#F4F1EA', padding: '80px 32px 64px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'end', maxWidth: 1280, margin: '0 auto' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#DA5B0B', marginBottom: 18 }}>
            EST. 1962 · TYNE &amp; ROTTERDAM
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 104, fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.03em', textTransform: 'uppercase', margin: 0 }}>
            Chains that<br/>hold ships.
          </h1>
          <p style={{ maxWidth: 520, marginTop: 20, fontFamily: 'var(--font-sans)', fontSize: 17, lineHeight: 1.4, color: '#B3B9C0' }}>
            Forged anchor chain for vessels 8 t – 400,000 dwt. Quenched, galvanised, certified.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
            <button style={{ background: '#DA5B0B', color: '#0F1115', border: 0, padding: '16px 22px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', boxShadow: '0 2px 0 0 #F4F1EA', cursor: 'pointer' }}>Request a quote →</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 1, background: '#22262E', border: '1px solid #22262E' }}>
          {[
            ['SIZES', 'Ø 12 – 162 mm'],
            ['MBL up to', '19,860 kN'],
            ['Grades', 'R3 · R3S · R4 · R4S · R5'],
            ['Approvals', 'DNV ABS LR BV CCS KR NK'],
            ['Lead time', '6 – 10 wk'],
            ['Inventory', '4,200 t · ready'],
          ].map(([k,v]) => (
            <div key={k} style={{ background: '#0F1115', padding: '18px 16px' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8A939C' }}>{k}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, marginTop: 6, color: '#F4F1EA', fontVariantNumeric: 'tabular-nums' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductGrid({ onOpen }) {
  const products = [
    { id: 'studlink-r4', tag: 'CC-SLC-R4', title: 'STUD-LINK CHAIN', grade: 'R4', sub: 'Ø 26 – 162 mm', mbl: '19,860 kN', stock: 'IN STOCK' },
    { id: 'studlink-r3', tag: 'CC-SLC-R3', title: 'STUD-LINK CHAIN', grade: 'R3', sub: 'Ø 26 – 142 mm', mbl: '14,310 kN', stock: 'IN STOCK' },
    { id: 'open-link',  tag: 'CC-OLC-U3', title: 'OPEN-LINK CHAIN', grade: 'U3', sub: 'Ø 12 – 48 mm',  mbl: '2,200 kN',  stock: 'IN STOCK' },
    { id: 'stockless',  tag: 'CC-ANK-SL', title: 'STOCKLESS ANCHOR', grade: 'HHP', sub: '60 kg – 36 t', mbl: '—', stock: 'INDENT' },
    { id: 'hhp',        tag: 'CC-ANK-HHP', title: 'HIGH-HOLDING ANCHOR', grade: 'SHHP', sub: '180 kg – 18 t', mbl: '—', stock: 'INDENT' },
    { id: 'shackles',   tag: 'CC-ACC-KENTER', title: 'KENTER SHACKLES', grade: 'R4', sub: 'Ø 26 – 162 mm', mbl: 'matched', stock: 'IN STOCK' },
  ];
  return (
    <section style={{ background: '#F4F1EA', padding: '80px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '2px solid #0F1115', paddingBottom: 16, marginBottom: 32 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5C6670' }}>§01 · Catalogue</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 0.95, margin: '6px 0 0' }}>What we forge</h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#5C6670' }}>06 product families</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {products.map(p => <ProductCard key={p.id} {...p} onClick={() => onOpen(p)} />)}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ tag, title, grade, sub, mbl, stock, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        background: '#FBF9F4',
        border: '1px solid #B3B9C0',
        cursor: 'pointer',
        transition: 'border-color 180ms cubic-bezier(.2,0,0,1)',
        borderColor: hover ? '#0F1115' : '#B3B9C0',
      }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #0F1115', padding: '8px 12px' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#0F1115' }}>Product</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#5C6670' }}>{tag}</span>
      </div>
      <div style={{ aspectRatio: '4/3', background: 'linear-gradient(135deg, #181A20 0%, #3A4148 40%, #5C6670 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 14px)' }}></div>
        <div style={{ position:'absolute', bottom:12, right:12, background:'#DA5B0B', padding:'4px 10px', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#0F1115' }}>{stock}</div>
      </div>
      <div style={{ padding: 18 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.015em', margin: 0, lineHeight: 1 }}>{title}</h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 12, marginTop: 14 }}>
          <Spec k="Grade" v={grade}/>
          <Spec k="Size" v={sub}/>
          <Spec k="MBL" v={mbl}/>
        </div>
        <div style={{ marginTop: 16, display:'flex', justifyContent:'flex-end' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: hover ? '#DA5B0B' : '#0F1115' }}>View spec →</span>
        </div>
      </div>
    </article>
  );
}

function Spec({ k, v }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5C6670' }}>{k}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#0F1115', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
    </div>
  );
}

function CtaStrip() {
  return (
    <section style={{ background: '#0F1115', color: '#F4F1EA', position: 'relative' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:4, background:'#DA5B0B' }}></div>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#8A939C', marginBottom: 10 }}>Request a quote</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 0.95, margin: 0 }}>
            Spec your chain. Get a certificate, not a brochure.
          </h3>
          <div style={{ marginTop: 14, fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B3B9C0' }}>
            <a href="#" style={{ color: '#F4F1EA', textDecoration: 'underline', textDecorationColor: '#5C6670', textUnderlineOffset: 4 }}>Download the spec library ↗</a>
          </div>
        </div>
        <button style={{ background: '#DA5B0B', color: '#0F1115', border: 0, padding: '18px 26px', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', boxShadow: '0 2px 0 0 #F4F1EA', cursor: 'pointer', flexShrink: 0 }}>Start spec →</button>
      </div>
    </section>
  );
}

window.Hero = Hero;
window.ProductGrid = ProductGrid;
window.ProductCard = ProductCard;
window.CtaStrip = CtaStrip;
