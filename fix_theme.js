const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? 
      walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const replacements = [
  // Muted text
  { regex: /text-white\/40(?!\s*dark:)/g, replace: 'text-gray-400 dark:text-white/40' },
  // Secondary text
  { regex: /text-white\/60(?!\s*dark:)/g, replace: 'text-gray-600 dark:text-white/60' },
  // Less common secondary text
  { regex: /text-white\/80(?!\s*dark:)/g, replace: 'text-gray-700 dark:text-white/80' },
  // Primary text
  { regex: /text-white\/90(?!\s*dark:)/g, replace: 'text-gray-900 dark:text-white/90' },
  // Solid white text (exclude cases where we already have dark:text-white to avoid infinite loop of replacement)
  { regex: /text-white(?!\/)(?!\s*dark:)(?!.*?dark:text-white)/g, replace: 'text-gray-900 dark:text-white' },
  // Fix background overlays for light mode (e.g., hover states)
  { regex: /bg-white\/5(?!\s*dark:)/g, replace: 'bg-white/80 shadow-md dark:shadow-none dark:bg-white/5' },
  { regex: /bg-white\/10(?!\s*dark:)/g, replace: 'bg-gray-100 dark:bg-white/10' },
  { regex: /bg-white\/20(?!\s*dark:)/g, replace: 'bg-gray-200 dark:bg-white/20' },
  // Fix borders
  { regex: /border-white\/5(?!\s*dark:)/g, replace: 'border-gray-200 dark:border-white/5' },
  { regex: /border-white\/10(?!\s*dark:)/g, replace: 'border-gray-200 dark:border-white/10' },
  { regex: /border-white\/20(?!\s*dark:)/g, replace: 'border-gray-300 dark:border-white/20' }
];

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let newContent = content;
    
    // We want to avoid replacing already replaced classes.
    // A simple regex approach will work if we're careful.
    
    // Let's implement a safer replacement that splits by class="..." attributes
    newContent = newContent.replace(/className="([^"]+)"/g, (match, classStr) => {
        let modifiedStr = classStr;
        
        // Manual replacements to avoid double-replacing
        modifiedStr = modifiedStr.replace(/\btext-white\/40\b/g, 'text-gray-400 dark:text-white/40');
        modifiedStr = modifiedStr.replace(/\btext-white\/60\b/g, 'text-gray-600 dark:text-white/60');
        modifiedStr = modifiedStr.replace(/\btext-white\/80\b/g, 'text-gray-700 dark:text-white/80');
        modifiedStr = modifiedStr.replace(/\btext-white\/90\b/g, 'text-gray-900 dark:text-white/90');
        
        // For text-white, only replace if not preceded by text-gray-900 dark:
        if (!modifiedStr.includes('dark:text-white')) {
             modifiedStr = modifiedStr.replace(/\btext-white\b/g, 'text-gray-900 dark:text-white');
        }
        
        modifiedStr = modifiedStr.replace(/\bbg-white\/5\b/g, 'bg-white shadow-sm dark:shadow-none dark:bg-white/5');
        modifiedStr = modifiedStr.replace(/\bbg-white\/10\b/g, 'bg-gray-100 dark:bg-white/10');
        modifiedStr = modifiedStr.replace(/\bbg-white\/20\b/g, 'bg-gray-200 dark:bg-white/20');
        
        modifiedStr = modifiedStr.replace(/\bborder-white\/5\b/g, 'border-gray-200 dark:border-white/5');
        modifiedStr = modifiedStr.replace(/\bborder-white\/10\b/g, 'border-gray-200 dark:border-white/10');
        modifiedStr = modifiedStr.replace(/\bborder-white\/20\b/g, 'border-gray-300 dark:border-white/20');
        
        // Remove duplicates if they got added
        modifiedStr = modifiedStr.split(' ').filter((v, i, a) => a.indexOf(v) === i).join(' ');

        return `className="${modifiedStr}"`;
    });

    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log('Updated', filePath);
    }
  }
});
