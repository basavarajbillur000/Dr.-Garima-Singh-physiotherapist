const fs = require('fs');

const replacements = [
  { from: /Healthbay Clinic/g, to: 'Dr. Garima Singh Physiotherapist' },
  { from: /Healthbay clinic/g, to: 'Dr. Garima Singh Physiotherapist' },
  { from: /Healthbay/g, to: 'Dr. Garima Singh' },
  { from: /<title>Contact Us \| Dr\. Garima Singh Physiotherapist, Balewadi, Pune<\/title>/g, to: '<title>Contact Us | Dr. Garima Singh Physiotherapist | Pune</title>' },
  { from: /<title>About Dr\. Sonam Patel \| Dr\. Garima Singh Physiotherapist, Baner, Pune<\/title>/g, to: '<title>About Dr. Garima Singh | Physiotherapist in Pune</title>' },
  { from: /<title>Dr\. Sonam's Physiotherapy Clinic \| Baner, Pune<\/title>/g, to: '<title>Dr. Garima Singh Physiotherapist | Pune</title>' }
];

const files = fs.readdirSync('.').filter(file => file.endsWith('.html'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  
  // Specific title fixes just in case
  content = content.replace(/<title>.*?<\/title>/g, (match) => {
     if (file === 'index.html') return '<title>Dr. Garima Singh Physiotherapist | Balewadi, Pune</title>';
     if (file === 'about.html') return '<title>About Dr. Garima Singh | Physiotherapist in Pune</title>';
     if (file === 'services.html') return '<title>Services | Dr. Garima Singh Physiotherapist | Pune</title>';
     if (file === 'contact.html') return '<title>Contact | Dr. Garima Singh Physiotherapist | Pune</title>';
     return match;
  });

  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
});
