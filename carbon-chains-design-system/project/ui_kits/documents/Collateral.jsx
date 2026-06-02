/* global React */
function BusinessCard() {
  return (
    <div style={{ width: 360, height: 210, background:'#0F1115', color:'#F4F1EA', position:'relative', overflow:'hidden', fontFamily:'var(--font-sans)' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:4, background:'#E07A1F' }}></div>
      <div style={{ padding:'24px', display:'flex', flexDirection:'column', justifyContent:'space-between', height:'100%', boxSizing:'border-box' }}>
        <img src="../../assets/logo-carbon-chains-reverse.svg" style={{ height: 16 }}/>
        <div>
          <div style={{ fontFamily:'var(--font-display)', fontSize:20, fontWeight:900, textTransform:'uppercase', letterSpacing:'-0.015em', lineHeight:1 }}>Hannah Quigley</div>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#8A939C', marginTop:4 }}>Sales · Offshore &amp; Naval</div>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:11, marginTop:10, lineHeight:1.5, color:'#D6DADE' }}>
            +44 191 555 0190<br/>hannah@carbonchains.co
          </div>
        </div>
      </div>
    </div>
  );
}

function PackingSlip() {
  return (
    <div style={{ background:'#FBF9F4', padding:32, maxWidth: 700, color:'#0F1115', fontFamily:'var(--font-sans)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', borderBottom:'2px solid #0F1115', paddingBottom:14 }}>
        <img src="../../assets/logo-carbon-chains.svg" style={{ height: 18 }}/>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:900, textTransform:'uppercase', letterSpacing:'-0.015em' }}>Packing slip</div>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'#5C6670' }}>CC-PKG-2026-00184 · 12 MAY 2026</div>
        </div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, marginTop:16, fontFamily:'var(--font-mono)', fontSize:11, color:'#3A4148', lineHeight:1.5 }}>
        <div><b style={{ color:'#0F1115' }}>Consignee</b><br/>M/V Maersk Cardiff · IMO 9805712<br/>Port of Singapore · Berth 24</div>
        <div><b style={{ color:'#0F1115' }}>Shipper</b><br/>Carbon Chains BV · Rotterdam Yard<br/>Pier 7C · Botlek 3197 LA</div>
      </div>
      <table style={{ width:'100%', borderCollapse:'collapse', marginTop:20 }}>
        <thead><tr style={{ borderTop:'2px solid #0F1115', borderBottom:'1px solid #0F1115' }}>
          {['Pkg #','Contents','Gross · kg','L × W × H · m','Serial range'].map((h,i) => (
            <th key={h} style={{ textAlign: i < 2 ? 'left' : 'right', padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase' }}>{h}</th>
          ))}
        </tr></thead>
        <tbody>
          {[
            ['001', 'Stud-link chain Ø76 R4 · 137.5m', '17,654', '2.40 × 2.40 × 1.20', 'CC-04812-A001 → 458'],
            ['002', 'Stud-link chain Ø76 R4 · 137.5m', '17,654', '2.40 × 2.40 × 1.20', 'CC-04812-A459 → 916'],
            ['003', 'Stud-link chain Ø76 R4 · 137.5m', '17,654', '2.40 × 2.40 × 1.20', 'CC-04812-A917 → 1374'],
            ['004', 'Kenter shackles ×12 · swivels ×2',   '684',    '0.90 × 0.60 × 0.60', '—'],
          ].map((r,i) => (
            <tr key={i} style={{ borderBottom:'1px solid #D6DADE' }}>
              {r.map((c,j) => (
                <td key={j} style={{ padding:'8px 0', fontFamily:'var(--font-mono)', fontSize:12, textAlign: j < 2 ? 'left' : 'right', fontVariantNumeric:'tabular-nums' }}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop:18, display:'flex', justifyContent:'space-between', fontFamily:'var(--font-mono)', fontSize:12 }}>
        <span>Total packages · 04</span><span>Total gross · 53,646 kg</span>
      </div>
    </div>
  );
}

function EmailSignature({ brand='chains' }) {
  const isCarbonCo = brand === 'co';
  return (
    <div style={{ fontFamily:'var(--font-sans)', maxWidth: 520, background:'#FBF9F4', padding:0 }}>
      <table style={{ borderCollapse:'collapse', width:'100%' }}>
        <tbody>
          <tr>
            <td style={{ width:6, background:'#0F1115' }}></td>
            <td style={{ padding:'14px 18px', background:'#0F1115', color:'#F4F1EA' }}>
              <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:900, textTransform:'uppercase', letterSpacing:'-0.015em', color:'#F4F1EA' }}>
                  {isCarbonCo ? 'CARBON CO.' : 'CARBON CHAINS'}
                </div>
              </div>
              <div style={{ fontFamily:'var(--font-sans)', fontSize:13, fontWeight:700, color:'#F4F1EA', marginTop:10 }}>Hannah Quigley</div>
              <div style={{ fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase', color:'#8A939C', marginTop:2 }}>Sales · Offshore &amp; Naval</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'#D6DADE', marginTop:8, lineHeight:1.5 }}>
                +44 191 555 0190 · hannah@{isCarbonCo ? 'carbon.co' : 'carbonchains.co'}<br/>
                Tyne Works · North Shields NE29 6DT · UK
              </div>
            </td>
          </tr>
          {/* tagline strip */}
          <tr>
            <td colSpan="2" style={{ background:'#A6E22E', padding:'8px 18px', fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#0F1115' }}>
              {isCarbonCo ? 'Carbon Co. · Built for the next century' : 'Chains that hold ships · Since 1962'}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

window.BusinessCard = BusinessCard;
window.PackingSlip = PackingSlip;
window.EmailSignature = EmailSignature;
