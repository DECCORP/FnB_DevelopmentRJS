// const JavaScriptObfuscator = require('javascript-obfuscator');
// const fs = require('fs');
// const path = require('path');

// const buildDir = path.join(__dirname, 'build', 'static', 'js');
// fs.readdirSync(buildDir).forEach(file => {
//     if (file.endsWith('.js')) {
//         const filePath = path.join(buildDir, file);
//         const code = fs.readFileSync(filePath, 'utf8');
//         const obfuscatedCode = JavaScriptObfuscator.obfuscate(code, {
//             compact: true,
//             controlFlowFlattening: true,
//             stringArray: true,
//             stringArrayEncoding: ['rc4'],
//             stringArrayThreshold: 0.75
//         }).getObfuscatedCode();
//         fs.writeFileSync(filePath, obfuscatedCode);
//     }
// });

// const JavaScriptObfuscator = require('javascript-obfuscator');
// const fs = require('fs');
// const path = require('path');

// const buildDir = path.join(__dirname, 'build', 'static', 'js');

// fs.readdirSync(buildDir).forEach(file => {
//   const isJs = file.endsWith('.js');
//   const isChart = file.includes('chart');
//   const isVendor = file.includes('vendor') || file.includes('runtime');

//   if (isJs && !isChart && !isVendor) {
//     const filePath = path.join(buildDir, file);
//     const code = fs.readFileSync(filePath, 'utf8');

//     const obfuscatedCode = JavaScriptObfuscator.obfuscate(code, {
//       compact: true,
//       controlFlowFlattening: false,
//       stringArray: true,
//       stringArrayEncoding: ['rc4'],
//       stringArrayThreshold: 0.75
//     }).getObfuscatedCode();

//     fs.writeFileSync(filePath, obfuscatedCode);
//     console.log(`✔ Obfuscated ${file}`);
//   }
// });

// const JavaScriptObfuscator = require('javascript-obfuscator');
// const fs = require('fs');
// const path = require('path');

// const buildDir = path.join(__dirname, 'build', 'static', 'js');

// // CHỈ obfuscate file bắt đầu bằng 'main.'
// fs.readdirSync(buildDir).forEach(file => {
//   if (file.endsWith('.js') && file.startsWith('main.')) {
//     const filePath = path.join(buildDir, file);
//     const code = fs.readFileSync(filePath, 'utf8');

//     const obfuscatedCode = JavaScriptObfuscator.obfuscate(code, {
//       compact: true,
//       controlFlowFlattening: false, // nên tắt
//       stringArray: true,
//       stringArrayEncoding: ['rc4'],
//       stringArrayThreshold: 0.75
//     }).getObfuscatedCode();

//     fs.writeFileSync(filePath, obfuscatedCode);
//     console.log(`✔ Obfuscated ${file}`);
//   }
// });


const JavaScriptObfuscator = require('javascript-obfuscator');
const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, 'build', 'static', 'js');

fs.readdirSync(buildDir).forEach(file => {
  const isJs = file.endsWith('.js');
  const filePath = path.join(buildDir, file);
  const code = fs.readFileSync(filePath, 'utf8');

  const containsChart = code.includes('Chart.register') || code.includes('chart.js') || code.includes('ArcElement');
  const isVendor = file.includes('vendor') || file.includes('runtime');

  if (isJs && !isVendor && !containsChart) {
    const obfuscatedCode = JavaScriptObfuscator.obfuscate(code, {
      compact: true,
      controlFlowFlattening: false,
      stringArray: true,
      stringArrayEncoding: ['rc4'],
      stringArrayWrappersType: 'function',
      stringArrayThreshold: 0.75,
      stringArrayIndexShift: true,
      rotateStringArray: true,
      transformObjectKeys: true,
      deadCodeInjection: true,
      deadCodeInjectionThreshold: 0.4,
      renameGlobals: true,


    }).getObfuscatedCode();

    fs.writeFileSync(filePath, obfuscatedCode);
    console.log(`Obfuscated ${file}`);
  } else {
    console.log(`Skipped ${file} (Chart.js or vendor detected)`);
  }
});