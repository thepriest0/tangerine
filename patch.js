const fs = require('fs');
const file = 'c:\\Users\\HP\\Downloads\\kitchen\\tangerine\\src\\app\\components\\WhyTangerine.tsx';
let str = fs.readFileSync(file, 'utf8');

let p1 = str.indexOf('{/* Group 1');
let p2 = str.indexOf('{/* Group 2');
let p3 = str.indexOf('{/* Group 3');
let pT3 = str.indexOf('{/* Bubble text 3');
let pEnd = str.indexOf('    </div>\n  );\n}\n\n// ─── Main Section');

if (p1 > -1 && p2 > -1 && p3 > -1 && pT3 > -1 && pEnd > -1) {
    let before = str.substring(0, p1);

    let g1_part = str.substring(p1, p2);
    let g2_part = str.substring(p2, p3);
    let g3_part = str.substring(p3, pT3);
    let t3_part = str.substring(pT3, pEnd);

    let after = str.substring(pEnd);

    let anim1 = `      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: [0, 1, 1, 0], y: [15, 0, -5, -15] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.15, 0.85, 1], ease: "easeOut", delay: 0 }}
      >\n`;
    let anim2 = `      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: [0, 1, 1, 0], y: [15, 0, -5, -15] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.15, 0.85, 1], ease: "easeOut", delay: 2 }}
      >\n`;
    let anim3 = `      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: [0, 1, 1, 0], y: [15, 0, -5, -15] }}
        transition={{ duration: 6, repeat: Infinity, times: [0, 0.15, 0.85, 1], ease: "easeOut", delay: 4 }}
      >\n`;

    let newStr = before +
        anim1 + '  ' + g1_part.split('\n').join('\n  ') + '  ' + t3_part.split('\n').join('\n  ') + '      </motion.div>\n' +
        anim2 + '  ' + g2_part.split('\n').join('\n  ') + '      </motion.div>\n' +
        anim3 + '  ' + g3_part.split('\n').join('\n  ') + '      </motion.div>\n' +
        after;

    fs.writeFileSync(file, newStr);
    console.log('Successfully refactored Card 3');
} else {
    console.log('Failed to match indices', p1, p2, p3, pT3, pEnd);
    console.log('snippets around pEnd', str.substring(str.length - 200));
}
