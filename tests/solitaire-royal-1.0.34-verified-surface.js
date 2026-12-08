const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
function must(re, label){if(!re.test(html)) throw new Error('missing '+label)}
must(/application-version\\" content=\\"1\\.0\\.34/, 'release marker');
must(/Solitaire Royal 1\\.0\\.34/, 'embedded release marker');
must(/id=\\"verified\\"[^>]*>Geprüft lösbar/, 'verified-deal control');
must(/const certificates=\\[/, 'verified certificates');
must(/function royalCelebrate\\(\\)/, 'canvas celebration');
must(/createElement\\('canvas'\\)/, 'canvas surface');
must(/function hint\\(/, 'search hint');
must(/const visibleKey=/, 'loop key');
must(/const CACHE='solitaire-royal-v28'/, 'offline cache v28');
console.log('1.0.34 verified-deal/canvas/offline surface checks passed');
