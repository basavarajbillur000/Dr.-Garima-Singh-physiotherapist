const fs = require('fs');

const replacements = [
  { from: /Lead Physiotherapist/g, to: 'Dr. Garima Singh, BPTh/BPT' },
  { from: /Our Dr\. Garima Singh, BPTh\/BPT/g, to: 'Dr. Garima Singh' }, // fix double word if any
  { from: /Our Lead Physiotherapist/g, to: 'Dr. Garima Singh' },
  { from: /Hi Healthbay Clinic/g, to: 'Hi Dr. Garima Singh' } // optional, but a personal touch for the whatsapp link
];

const files = fs.readdirSync('.').filter(file => file.endsWith('.html'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  
  // Custom fix since I over-replaced BPTh/BPT in the original script
  content = content.replace(/Dr\. Garima Singh, BPTh\/BPT, BPTh\/BPT/g, 'Dr. Garima Singh, BPTh/BPT');
  
  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
});
