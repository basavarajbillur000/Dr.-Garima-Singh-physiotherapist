const fs = require('fs');
const path = require('path');

const directory = '.';

const replacements = [
  { from: /Dr\. Sonam's Physiotherapy Clinic/g, to: 'Healthbay Clinic' },
  { from: /Dr\. Sonam's Physiotherapy/g, to: 'Healthbay Clinic' },
  { from: /Dr\. Sonam Patel, BPTh\/BPT/g, to: 'Lead Physiotherapist' },
  { from: /Dr\. Sonam Patel/g, to: 'Lead Physiotherapist' },
  { from: /Dr\. Sonam/g, to: 'Our Lead Physiotherapist' },
  { from: /Baner, Pune/g, to: 'Balewadi, Pune' },
  { from: /918999566957/g, to: '919921194236' },
  { from: /\+918999566957/g, to: '+919921194236' },
  { from: /dr-sonam-hero\.jpeg/g, to: 'healthbay-hero.jpg' },
  // Address updates if any specific text exists
  { from: /103, transbay, opposite SKP campus/gi, to: '103, transbay, opposite SKP campus' }
];

const files = fs.readdirSync(directory).filter(file => file.endsWith('.html'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  
  // also inject new map link
  content = content.replace(/https:\/\/maps\.app\.goo\.gl\/[a-zA-Z0-9]+/g, 'https://maps.app.goo.gl/PemPm5xc3HwSHgq19');
  
  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
});
