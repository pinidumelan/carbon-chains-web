/* global React */
function Invoice() {
  const lines = [
    { code: 'CC-SLC-R4-076', desc: 'Stud-link anchor chain · Ø 76 mm · Grade R4', qty: '412.50', unit: 'm', rate: '184.20', total: '75,982.50' },
    { code: 'CC-KSH-076',   desc: 'Kenter joining shackle · Ø 76 mm · R4 matched', qty: '12',     unit: 'pc',  rate: '486.00', total: '5,832.00' },
    { code: 'CC-SWL-076',   desc: 'Swivel · Ø 76 mm', qty: '2', unit: 'pc',  rate: '1,240.00', total: '2,480.00' },
    { code: 'CC-CERT-W22',  desc: 'IACS W22 certification · DNV witnessed', qty: '1', unit: 'lot', rate: '1,800.00', total: '1,800.00' },
    { code: 'CC-LOG-SEA',   desc: 'Logistics · Rotterdam → Singapore FOB', qty: '1', unit: 'lot', rate: '4,640.00', total: '4,640.00' },
  ];
  return (
    <div style={{ background:'#FBF9F4', padding:'48px', maxWidth:840, margin:'0 auto', color:'#0F1115', fontFamily:'var(--font-sans)' }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', borderBottom:'4px solid #0F1115', paddingBottom:24 }}>
        <div>
          <img src="../../assets/logo-carbon-chains.svg" style={{ height: 22 }}/>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'#5C6670', marginTop:14, lineHeight:1.5 }}>
            Carbon Chains Ltd<br/>
            Tyne Works · North Shields NE29 6DT · UK<br/>
            VAT GB 482 9110 03 · Reg. 04829110
          </div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:36, fontWeight:900, textTransform:'uppercase', letterSpacing:'-0.02em', lineHeight:1 }}>Invoice</div>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:13, marginTop:8, fontVariantNumeric:'tabular-nums' }}>CC-INV-2026-00184</div>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'#5C6670', marginTop:4 }}>Issued 12 MAY 2026 · Due 11 JUN 2026</div>
        </div>
      </div>

      {/* Bill to */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:24, marginTop:24 }}>
        {[
          ['Billed to', 'Maersk Tankers A/S\nEsplanaden 50\n1098 København K\nDenmark'],
          ['Vessel', 'M/V Maersk Cardiff\nIMO 9805712\nCallsign OXPN2'],
          ['PO / Ref', 'PO-MT-2026-0918\nContact: J. Holm\norders@maersktankers.com'],
        ].map(([k,v]) => (
          <div key={k}>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#5C6670', marginBottom:6 }}>{k}</div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'#0F1115', whiteSpace:'pre-line', lineHeight:1.5 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Line items */}
      <table style={{ width:'100%', borderCollapse:'collapse', marginTop:32 }}>
        <thead>
          <tr style={{ borderTop:'2px solid #0F1115', borderBottom:'2px solid #0F1115' }}>
            <th style={{ textAlign:'left',  padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', width:'15%' }}>Code</th>
            <th style={{ textAlign:'left',  padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase' }}>Description</th>
            <th style={{ textAlign:'right', padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', width:'8%' }}>Qty</th>
            <th style={{ textAlign:'right', padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', width:'6%' }}>U</th>
            <th style={{ textAlign:'right', padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', width:'12%' }}>Rate (€)</th>
            <th style={{ textAlign:'right', padding:'8px 0', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', width:'14%' }}>Total (€)</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l,i) => (
            <tr key={i} style={{ borderBottom:'1px solid #D6DADE' }}>
              <td style={{ padding:'10px 0', fontFamily:'var(--font-mono)', fontSize:12, fontVariantNumeric:'tabular-nums' }}>{l.code}</td>
              <td style={{ padding:'10px 8px', fontSize:13 }}>{l.desc}</td>
              <td style={{ padding:'10px 0', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, fontVariantNumeric:'tabular-nums' }}>{l.qty}</td>
              <td style={{ padding:'10px 0', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, color:'#5C6670' }}>{l.unit}</td>
              <td style={{ padding:'10px 0', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:12, fontVariantNumeric:'tabular-nums' }}>{l.rate}</td>
              <td style={{ padding:'10px 0', textAlign:'right', fontFamily:'var(--font-mono)', fontSize:13, fontVariantNumeric:'tabular-nums', fontWeight:600 }}>{l.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display:'flex', justifyContent:'flex-end', marginTop:16 }}>
        <div style={{ width:300 }}>
          {[
            ['Subtotal', '90,734.50'],
            ['Discount · loyalty 2%', '−1,814.69'],
            ['VAT · 0% export', '0.00'],
          ].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', fontFamily:'var(--font-mono)', fontSize:13, fontVariantNumeric:'tabular-nums', borderBottom:'1px solid #D6DADE' }}>
              <span style={{ color:'#5C6670' }}>{k}</span><span>{v}</span>
            </div>
          ))}
          <div style={{ background:'#0F1115', color:'#F4F1EA', padding:'14px 12px', marginTop:8, display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
            <span style={{ fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase' }}>Total due · €</span>
            <span style={{ fontFamily:'var(--font-display)', fontSize:24, fontWeight:900, fontVariantNumeric:'tabular-nums' }}>88,919.81</span>
          </div>
        </div>
      </div>

      {/* Footer / certificate */}
      <div style={{ marginTop:32, padding:'14px 16px', background:'#ECE7DC', borderLeft:'4px solid #E07A1F' }}>
        <div style={{ fontFamily:'var(--font-sans)', fontSize:11, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#0F1115' }}>Material certification</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'#3A4148', marginTop:6, lineHeight:1.5 }}>
          IACS W22 certificate CC-2026-04812 · DNV witnessed · MTR attached.<br/>
          All chain individually serialised. Heat treatment lot 26-A114. Galvanised to ISO 1461.
        </div>
      </div>

      {/* Payment */}
      <div style={{ marginTop:24, display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, fontFamily:'var(--font-mono)', fontSize:11, color:'#5C6670', lineHeight:1.5 }}>
        <div>
          <div style={{ fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#0F1115', marginBottom:6 }}>Payment</div>
          IBAN GB29 NWBK 6016 1331 9268 19<br/>
          SWIFT NWBKGB2L · Sort 60-16-13 · Acct 31926819<br/>
          Reference: CC-INV-2026-00184
        </div>
        <div>
          <div style={{ fontFamily:'var(--font-sans)', fontSize:10, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase', color:'#0F1115', marginBottom:6 }}>Terms</div>
          Net 30. Late payment 1.5% / mo. Title retained until cleared funds. Subject to UK law.
        </div>
      </div>
    </div>
  );
}
window.Invoice = Invoice;
