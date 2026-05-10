const fs = require('fs');

const replacements = [
  { from: /Hi%20Dr\.%20Sonam/g, to: 'Hi%20Healthbay%20Clinic' },
  { from: /Hi Our Lead Physiotherapist/g, to: 'Hi Healthbay Clinic' },
  { from: /2nd Floor, Ek Onkar Paradise, Survey No\. 33\/2P\/1, Pan Card Club Road, Above Axis Bank, Near Murkute Garden, Balewadi, Pune – 411045/g, to: 'Healthbay clinic, 103, transbay, opposite SKP campus, Balewadi, Pune, Maharashtra 411045' },
  { from: /11 Mallard Place, Forest Lake QLD 4078/g, to: 'Healthbay clinic, 103, transbay, opposite SKP campus, Balewadi, Pune, Maharashtra 411045' }
];

const files = fs.readdirSync('.').filter(file => file.endsWith('.html'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
});
