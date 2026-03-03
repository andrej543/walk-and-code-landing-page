const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const logos = [
  {
    name: 'wharton',
    filename: 'File:Wharton-logo.png',
    ext: '.png'
  },
  {
    name: 'upenn',
    filename: 'File:UPenn_shield_with_banner.svg',
    ext: '.svg'
  },
  {
    name: 'citibank',
    filename: 'File:Citi.svg',
    ext: '.svg'
  },
  {
    name: 'birdwingo',
    url: 'https://www.birdwingo.com/favicon.png',
    ext: '.png'
  },
  {
    name: 'eon',
    filename: 'File:Logo E.ON.svg',
    ext: '.svg'
  },
  {
    name: 'kings-college',
    filename: 'File:King%27s_College_London_logo.svg',
    ext: '.svg'
  },
  {
    name: 'utrecht-university',
    filename: 'File:Utrecht_University_logo.svg',
    ext: '.svg'
  },
  {
    name: 'alpaca-markets',
    url: 'https://files.readme.io/2a85a89-black-alpaca-logo.svg',
    ext: '.svg'
  }
];

async function getWikimediaUrl(filename) {
  const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${filename}&prop=imageinfo&iiprop=url&format=json`;
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': 'WalkAndCodeBot/1.0 (contact@example.com) Node.js/20' }
  });
  const data = await res.json();
  const pages = data.query.pages;
  const pageId = Object.keys(pages)[0];
  if (pageId === '-1' || !pages[pageId].imageinfo) {
    // try commons
    const commonsUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${filename}&prop=imageinfo&iiprop=url&format=json`;
    const res2 = await fetch(commonsUrl, {
      headers: { 'User-Agent': 'WalkAndCodeBot/1.0 (contact@example.com) Node.js/20' }
    });
    const data2 = await res2.json();
    const pages2 = data2.query.pages;
    const pageId2 = Object.keys(pages2)[0];
    if (pageId2 === '-1' || !pages2[pageId2].imageinfo) {
      throw new Error(`Could not find URL for ${filename}`);
    }
    return pages2[pageId2].imageinfo[0].url;
  }
  return pages[pageId].imageinfo[0].url;
}

async function downloadImage(url, filepath) {
  const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
  execSync(`curl -s -L -A "${ua}" -o "${filepath}" "${url}"`);
  
  const stats = fs.statSync(filepath);
  if (stats.size < 100) {
    const content = fs.readFileSync(filepath, 'utf8');
    if (content.includes('404 Not Found') || content.includes('403 Forbidden') || content.includes('File not found')) {
      throw new Error(`Failed to download ${url}: ${content}`);
    }
  }
}

async function main() {
  const logosDir = path.join(process.cwd(), 'public', 'logos');
  
  if (!fs.existsSync(logosDir)) {
    fs.mkdirSync(logosDir, { recursive: true });
  }

  for (const logo of logos) {
    const oldSvgPath = path.join(logosDir, `${logo.name}.svg`);
    const newFilePath = path.join(logosDir, `${logo.name}${logo.ext}`);
    
    console.log(`Downloading ${logo.name}...`);
    try {
      let url = logo.url;
      if (logo.filename) {
        url = await getWikimediaUrl(logo.filename);
      }
      
      await downloadImage(url, newFilePath);
      console.log(`Successfully downloaded ${logo.name}${logo.ext}`);
      
      if (logo.ext !== '.svg' && fs.existsSync(oldSvgPath)) {
        fs.unlinkSync(oldSvgPath);
        console.log(`Removed old ${logo.name}.svg`);
      }
    } catch (err) {
      console.error(`Error downloading ${logo.name}:`, err.message);
    }
  }
  
  // Update components/logo-carousel.tsx
  const carouselPath = path.join(process.cwd(), 'components', 'logo-carousel.tsx');
  if (fs.existsSync(carouselPath)) {
    let content = fs.readFileSync(carouselPath, 'utf8');
    
    logos.forEach(logo => {
      if (logo.ext === '.png') {
        const regex = new RegExp(`src: "/logos/${logo.name}\\.svg"`, 'g');
        content = content.replace(regex, `src: "/logos/${logo.name}.png"`);
      }
    });
    
    fs.writeFileSync(carouselPath, content);
    console.log('Updated components/logo-carousel.tsx');
  }
  
  console.log('Done downloading logos.');
}

main();
