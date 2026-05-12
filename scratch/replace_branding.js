import fs from 'fs';
import path from 'path';

const rootDir = process.argv[2] || '.';

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            if (!file.includes('node_modules') && !file.includes('.next') && !file.includes('.git')) {
                results = results.concat(walk(file));
            }
        } else {
            if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.js') || file.endsWith('.css')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(rootDir, 'src'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let changed = false;

    // Replace text but avoid image URLs if they contain fertfinda (as they are external assets)
    // We target common patterns for brand names in code
    
    // Pattern 1: FertFinda (no space)
    content = content.replace(/(?<!fertfinda\.co\.nz\/.*)FertFinda/g, 'FertiMart');
    
    // Pattern 2: Fert Finda (with space)
    content = content.replace(/(?<!fertfinda\.co\.nz\/.*)Fert Finda/g, 'FertiMart');

    // Also handle specific occurrences in their code
    content = content.replace(/siteName: \"Fert Finda\"/g, 'siteName: \"FertiMart\"');
    content = content.replace(/FERTFinda/g, 'FertiMart');

    fs.writeFileSync(file, content);
});

console.log('Branding replacement complete.');
