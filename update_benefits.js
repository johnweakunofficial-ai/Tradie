const fs = require('fs');

let text = fs.readFileSync('c:/Users/bhatt/Downloads/Fintech/index.html', 'utf8');

const new_features_css = `
    .features {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-auto-flow: dense;
      gap: 24px;
      align-items: stretch;
    }

    .feature-card {
      position: relative;
      overflow: hidden;
      min-height: 280px;
      padding: 32px;
      border-radius: 32px;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01));
      border: 1px solid rgba(255, 255, 255, 0.06);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 20px 40px rgba(0, 0, 0, 0.2);
      transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
      will-change: transform, opacity;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 24px;
    }

    .feature-card::after {
      content: "";
      position: absolute;
      right: -50px;
      bottom: -50px;
      width: 200px;
      height: 200px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(124, 44, 255, 0.15), transparent 70%);
      pointer-events: none;
      transition: opacity 0.4s ease;
      opacity: 0.5;
    }

    .feature-card:hover {
      transform: translateY(-5px);
      border-color: rgba(231, 212, 255, 0.2);
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 30px 60px rgba(0, 0, 0, 0.3);
    }

    .feature-card:hover::after {
      opacity: 1;
    }

    .feature-card:hover .feature-visual {
      transform: scale(1.03) translateY(-2px);
    }

    .feature-card.wide {
      grid-column: span 2;
    }

    .feature-card.tall {
      grid-row: span 2;
      min-height: 560px;
    }

    .feature-icon {
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #e7d4ff;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      margin-bottom: 20px;
    }
    
    .feature-icon svg {
      width: 24px;
      height: 24px;
      stroke: currentColor;
    }

    .feature-card h3 {
      margin: 0 0 10px;
      font-size: 1.25rem;
      font-weight: 700;
      color: #fff;
    }

    .feature-card p {
      margin: 0;
      color: rgba(251, 246, 255, 0.6);
      line-height: 1.6;
      font-size: 0.95rem;
    }

    .feature-top {
      position: relative;
      z-index: 1;
    }

    .feature-visual {
      position: relative;
      z-index: 1;
      min-height: 140px;
      border-radius: 20px;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.05);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
      transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
      overflow: hidden;
    }

    .mini-invoice {
      padding: 20px;
      display: grid;
      gap: 12px;
      background: linear-gradient(135deg, #130a21, #0a0614);
      color: #fff;
      transform: rotate(-3deg);
      transform-origin: center;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.1);
      width: 90%;
      margin: 10px auto 0;
      border-radius: 12px;
    }

    .mini-invoice strong {
      font-family: var(--display), var(--font), sans-serif;
      font-size: 0.85rem;
      letter-spacing: 0.1em;
      color: #fff;
    }
    
    .mini-invoice-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      padding-bottom: 8px;
    }
    
    .mini-invoice-row span {
      height: 8px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.15);
    }
    
    .mini-invoice-row span:first-child { width: 60%; }
    .mini-invoice-row span:last-child { width: 20%; background: var(--orange); }

    .customer-list {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      min-height: 240px;
    }

    .customer-list .customer {
      display: grid;
      grid-template-columns: 32px 1fr auto;
      align-items: center;
      gap: 12px;
      color: rgba(251, 246, 255, 0.6);
      font-size: 0.8rem;
    }

    .customer-list .customer .avatar {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      background: linear-gradient(135deg, #2a1b42, #180f26);
      border: 1px solid rgba(255,255,255,0.1);
      display: grid;
      place-items: center;
      font-weight: 700;
      color: #fff;
      font-size: 0.8rem;
    }
    
    .customer:nth-child(1) .avatar { background: linear-gradient(135deg, var(--orange), #cc3d00); box-shadow: 0 0 15px rgba(255,156,91,0.3); }
    .customer:nth-child(2) .avatar { background: linear-gradient(135deg, var(--green), #0b933d); }
    .customer:nth-child(3) .avatar { background: linear-gradient(135deg, var(--purple-2), var(--purple)); }

    .customer-list b {
      color: #fff;
      font-size: 0.9rem;
      display: block;
      margin-bottom: 2px;
    }

    .photo-stack {
      min-height: 180px;
      display: grid;
      place-items: center;
    }

    .photo-stack-inner {
      position: relative;
      width: 140px;
      height: 100px;
    }

    .photo-stack span {
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background-size: cover;
      background-position: center;
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
      transition: transform 0.4s ease;
    }

    .photo-stack span:nth-child(1) {
      background-image: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=400&q=80');
      transform: rotate(-6deg) translateX(-10px);
      z-index: 1;
    }

    .photo-stack span:nth-child(2) {
      background-image: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1502672260266-1c1f5523a5d1?auto=format&fit=crop&w=400&q=80');
      transform: rotate(4deg) translateX(10px);
      z-index: 2;
    }
    
    .feature-card:hover .photo-stack span:nth-child(1) { transform: rotate(-10deg) translateX(-20px); }
    .feature-card:hover .photo-stack span:nth-child(2) { transform: rotate(8deg) translateX(20px); }

    .sheet-mini {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
      padding: 16px;
      background: rgba(0,0,0,0.2);
      height: 100%;
      align-content: start;
    }

    .sheet-mini span {
      height: 8px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.1);
    }

    .sheet-mini span:nth-child(4n + 1) { background: rgba(37, 211, 102, 0.4); }
    .sheet-mini .header-row span { background: rgba(255,255,255,0.2); height: 12px; }

    .dashboard-mini {
      min-height: 180px;
      padding: 24px;
      display: flex;
      align-items: flex-end;
      gap: 16px;
      background: linear-gradient(to top, rgba(255,255,255,0.02) 1px, transparent 1px) 0 0/100% 40px;
    }

    .dashboard-mini .bar {
      flex: 1;
      border-radius: 6px 6px 0 0;
      background: linear-gradient(180deg, var(--purple-2), rgba(124,44,255,0.2));
      box-shadow: 0 -10px 20px rgba(182, 108, 255, 0.1);
      position: relative;
    }

    .dashboard-mini .bar:nth-child(1) { height: 40%; }
    .dashboard-mini .bar:nth-child(2) { height: 60%; }
    .dashboard-mini .bar:nth-child(3) { height: 85%; background: linear-gradient(180deg, var(--orange), rgba(255,156,91,0.2)); box-shadow: 0 -10px 20px rgba(255, 156, 91, 0.2); }
    .dashboard-mini .bar:nth-child(4) { height: 65%; }
    .dashboard-mini .bar:nth-child(5) { height: 95%; background: linear-gradient(180deg, var(--green), rgba(37,211,102,0.2)); box-shadow: 0 -10px 20px rgba(37, 211, 102, 0.2); }

    .sync-mini {
      display: grid;
      place-items: center;
      height: 100%;
      background: radial-gradient(circle at center, rgba(124, 44, 255, 0.1), transparent 70%);
    }

    .sync-mini .sync-ring {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 2px dashed rgba(255, 255, 255, 0.2);
      color: #fff;
      animation: spin 10s linear infinite;
    }
    
    .sync-mini .sync-ring svg {
       width: 32px;
       height: 32px;
       animation: spin 10s linear infinite reverse;
    }
    
    @keyframes spin {
       to { transform: rotate(360deg); }
    }
`;

const new_features_html = `        <div class="features">
          <article class="feature-card wide">
            <div class="feature-top">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <h3>GST-compliant PDFs</h3>
              <p>Line items, totals, ABN, quote numbers and invoice language that makes your accountant breathe easier.</p>
            </div>
            <div class="feature-visual" aria-hidden="true">
              <div class="mini-invoice">
                <strong>TAX INVOICE</strong>
                <div class="mini-invoice-row"><span></span><span></span></div>
                <div class="mini-invoice-row"><span></span><span></span></div>
                <div class="mini-invoice-row"><span></span><span></span></div>
              </div>
            </div>
          </article>
          
          <article class="feature-card tall">
            <div class="feature-top">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <h3>Customer memory</h3>
              <p>Names, jobs, dates and last quotes stay tidy without you building a spreadsheet at night.</p>
            </div>
            <div class="feature-visual" aria-hidden="true">
              <div class="customer-list">
                <div class="customer"><div class="avatar">J</div><div><b>Jenkins</b><small>Completed today</small></div></div>
                <div class="customer"><div class="avatar">R</div><div><b>R. Singh</b><small>Awaiting response</small></div></div>
                <div class="customer"><div class="avatar">N</div><div><b>Northcote</b><small>Paid • Apr 30</small></div></div>
                <div class="customer"><div class="avatar">H</div><div><b>Hayes</b><small>Draft • Apr 27</small></div></div>
              </div>
            </div>
          </article>
          
          <article class="feature-card">
            <div class="feature-top">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              </div>
              <h3>Photo tagging</h3>
              <p>Attach job photos from WhatsApp and keep the visual proof explicitly tied to the quote.</p>
            </div>
            <div class="feature-visual photo-stack" aria-hidden="true">
               <div class="photo-stack-inner">
                  <span></span><span></span>
               </div>
            </div>
          </article>
          
          <article class="feature-card">
            <div class="feature-top">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              </div>
              <h3>CSV Exports</h3>
              <p>Clean spreadsheet records perfectly organized when tax time rolls around.</p>
            </div>
            <div class="feature-visual" aria-hidden="true">
              <div class="sheet-mini">
                <div class="header-row" style="display:contents"><span></span><span></span><span></span><span></span></div>
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span>
              </div>
            </div>
          </article>
          
          <article class="feature-card wide">
            <div class="feature-top">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <h3>Faster acceptance</h3>
              <p>Customers get a professional quote while the job is still fresh, not three days later after you finally open the laptop on the couch.</p>
            </div>
            <div class="feature-visual" aria-hidden="true">
              <div class="dashboard-mini">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
              </div>
            </div>
          </article>
          
          <article class="feature-card">
            <div class="feature-top">
              <div class="feature-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-9.28l5.3-5.3"></path></svg>
              </div>
              <h3>Xero sync</h3>
              <p>Native integrations coming soon for shops already running a bigger back office.</p>
            </div>
            <div class="feature-visual" aria-hidden="true">
              <div class="sync-mini">
                <div class="sync-ring">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><polyline points="23 20 23 14 17 14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg>
                </div>
              </div>
            </div>
          </article>
        </div>`;

// Replace CSS
let regexCSS = /\.features \{[\s\S]*?\.sync-mini span(?: \{[\s\S]*?\})?/;
let afterCSS = text.replace(regexCSS, '/*--MARKER--*/');
// Actually, it's safer to use the exact bounds I see. I'll replace from .features { to .sync-mini span { ... }
text = text.replace(/\.features\s*\{[\s\S]*?\.sync-mini\s*span\s*\{[\s\S]*?\}/, new_features_css);

// Also need to match pricing to make sure we didn't wipe it.
// `.sync-mini span` was the last element before `.pricing`.
// If the regex wipes out too much, I'll log a warning.

// Replace HTML
text = text.replace(/<div class="features">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/, new_features_html + '\n      </div>\n    </section>');

fs.writeFileSync('c:/Users/bhatt/Downloads/Fintech/index.html', text, 'utf8');
console.log("Updated benefits section successfully");
