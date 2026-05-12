const fs = require('fs');

let text = fs.readFileSync('c:/Users/bhatt/Downloads/Fintech/index.html', 'utf8');

// 1. Remove stage-labels
text = text.replace(/<div class="stage-labels">[\s\S]*?<\/div>\s*<div class="product-scene">/g, '<div class="product-scene">');

// 2. Remove scene-mail element
text = text.replace(/\s*<div class="scene-mail">Quote Sent ✓<\/div>/g, '');

// 3. Remove GSAP animations for the removed elements
text = text.replace(/\s*gsap\.from\("\.scene-mail"[^;]+;/g, '');
text = text.replace(/\s*gsap\.from\("\.stage-chip"[^;]+;/g, '');

fs.writeFileSync('c:/Users/bhatt/Downloads/Fintech/index.html', text, 'utf8');
console.log("Pills removed");
