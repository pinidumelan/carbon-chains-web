/* global React */
function About() {
  return (
    <section style={{ background:'#FBF9F4', padding:'80px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ borderBottom:'2px solid #0F1115', paddingBottom:16, marginBottom: 40 }}>
          <div style={{ fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#5C6670' }}>§02 · Works</div>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:48, fontWeight:900, textTransform:'uppercase', letterSpacing:'-0.02em', lineHeight:0.95, margin:'6px 0 0' }}>Forged on the Tyne since 1962.</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:48 }}>
          <div>
            <p style={{ fontSize:17, lineHeight:1.5, color:'#0F1115' }}>
              Carbon Chains operates two forging works — Tyne (UK) and Rotterdam (NL) — supplying anchor chain and anchors to commercial shipping, offshore, naval and recreational sectors.
            </p>
            <p style={{ fontSize:15, lineHeight:1.5, color:'#3A4148', marginTop:16 }}>
              All chain is produced under IACS W22 and individually certified. Material is traced from melt to mooring. We do not subcontract heat treatment, galvanising, or proof testing.
            </p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:1, background:'#0F1115' }}>
            {[
              ['64','Years forging'],
              ['2','Works'],
              ['28','Service points'],
              ['4,200 t','Stock on hand'],
              ['IACS','W22 certified'],
              ['8','Class societies'],
            ].map(([n,l]) => (
              <div key={l} style={{ background:'#FBF9F4', padding:'24px 18px' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:40, fontWeight:900, lineHeight:1, letterSpacing:'-0.02em', color:'#0F1115' }}>{n}</div>
                <div style={{ fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#5C6670', marginTop:8 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
window.About = About;
