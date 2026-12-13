'use strict';

const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');

function removeDir(target) {
  if (!fs.existsSync(target)) return;
  if (typeof fs.rmSync === 'function') {
    fs.rmSync(target, { recursive: true, force: true });
    return;
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) {
      removeDir(full);
    } else {
      fs.unlinkSync(full);
    }
  }
  fs.rmdirSync(target);
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

removeDir(distDir);
fs.mkdirSync(distDir, { recursive: true });

const rootFiles = [
  'index.html',
  'magaza.html',
  'tanitim.html',
  '404.html',
  'robots.txt',
  'sitemap.xml'
];

for (const fileName of rootFiles) {
  const srcFile = path.join(rootDir, fileName);
  if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, path.join(distDir, fileName));
  }
}

const assetDirs = ['assets', 'styles', 'scripts'];
for (const dirName of assetDirs) {
  const srcSub = path.join(rootDir, dirName);
  if (fs.existsSync(srcSub)) {
    copyDir(srcSub, path.join(distDir, dirName));
  }
}

console.log('DoğaBilge AI statik çıktı dist/ klasörüne hazırlandı.');
