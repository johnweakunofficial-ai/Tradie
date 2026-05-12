const fs = require('fs');

let text = fs.readFileSync('c:/Users/bhatt/Downloads/Fintech/index.html', 'utf8');

// 1. Remove Three.js
text = text.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>\n  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>', '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>');

// 2. Replace Hero Stage HTML
const new_html = `        <div class="hero-stage" aria-hidden="true">
          <div class="stage-glow"></div>
          <div class="stage-labels">
            <span class="stage-chip">WhatsApp flow</span>
            <span class="stage-chip">ATO ready</span>
            <span class="stage-chip">Get paid faster</span>
          </div>
          <div class="product-scene">
            <div class="scene-panel">
              <div class="scene-pad"></div>
              <div class="premium-orb"></div>
              
              <div class="scene-phone">
                <div class="scene-screen">
                  <div class="scene-contact">WhatsApp</div>
                  <span class="scene-bubble">Fan + 2 GPOs.<br>3hrs labour<br>$340 parts</span>
                  <span class="scene-bubble bot">Total: $676.50 inc GST.<br>PDF generated.</span>
                </div>
              </div>

              <div class="scene-invoice">
                <strong>TAX INVOICE</strong>
                <small>INV-0012</small>
                <div class="invoice-lines">
                  <span></span><span></span><span></span>
                </div>
                <div class="invoice-total">
                  <span>Total</span>
                  <b>$676.50</b>
                </div>
              </div>

              <div class="scene-mail">Quote Sent ✓</div>
            </div>
          </div>
        </div>`;

text = text.replace(/<div class="hero-stage" aria-hidden="true">[\s\S]*?<canvas id="heroCanvas"><\/canvas>\s*<\/div>\s*<\/div>\s*<\/div>/, new_html);

// 3. Replace initHeroScene with GSAP Entrance Animation
const gsap_script = `      if (!reduced) {
        gsap.from(".scene-phone", { opacity: 0, y: 40, x: -20, rotation: -12, duration: 1.2, ease: "back.out(1.2)", delay: 0.8 });
        gsap.from(".scene-invoice", { opacity: 0, y: 40, x: 20, rotation: 12, duration: 1.2, ease: "back.out(1.2)", delay: 1 });
        gsap.from(".scene-mail", { opacity: 0, scale: 0.8, y: 20, duration: 0.8, ease: "back.out(1.5)", delay: 1.2 });
        gsap.from(".stage-chip", { opacity: 0, scale: 0.8, y: 20, duration: 0.8, stagger: 0.15, ease: "back.out(1.5)", delay: 1.1 });
      }`;

text = text.replace(/function initHeroScene\(\) \{[\s\S]*?initHeroScene\(\);/, gsap_script);

fs.writeFileSync('c:/Users/bhatt/Downloads/Fintech/index.html', text, 'utf8');
console.log("Done");
