#!/usr/bin/env node

/**
 * Performance Optimization Script for TFL Dashboard
 * Cleans up development environment and optimizes performance
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Starting TFL Dashboard Performance Optimization...\n');

// 1. Clean up node_modules cache
console.log('📦 Cleaning node_modules cache...');
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  const cachePath = path.join(nodeModulesPath, '.cache');
  if (fs.existsSync(cachePath)) {
    fs.rmSync(cachePath, { recursive: true, force: true });
    console.log('✅ Cleaned node_modules cache');
  }
}

// 2. Clean up Vite cache
console.log('\n🔧 Cleaning Vite cache...');
const viteCachePath = path.join(process.cwd(), 'node_modules', '.vite');
if (fs.existsSync(viteCachePath)) {
  fs.rmSync(viteCachePath, { recursive: true, force: true });
  console.log('✅ Cleaned Vite cache');
}

// 3. Clean up dist folder
console.log('\n📁 Cleaning dist folder...');
const distPath = path.join(process.cwd(), 'dist');
if (fs.existsSync(distPath)) {
  fs.rmSync(distPath, { recursive: true, force: true });
  console.log('✅ Cleaned dist folder');
}

// 4. Optimize package.json scripts
console.log('\n⚡ Optimizing package.json scripts...');
const packageJsonPath = path.join(process.cwd(), 'package.json');
if (fs.existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  
  // Add performance optimization scripts
  packageJson.scripts = {
    ...packageJson.scripts,
    'dev:fast': 'vite --force --mode development',
    'dev:clean': 'npm run clean && npm run dev',
    'clean': 'rimraf dist node_modules/.cache node_modules/.vite',
    'build:analyze': 'vite build --mode production && npx vite-bundle-analyzer dist/stats.html'
  };
  
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log('✅ Added performance scripts to package.json');
}

// 5. Create optimized .env.development
console.log('\n🔧 Creating optimized .env.development...');
const optimizedEnv = `# Optimized Development Environment Configuration
VITE_API_BASE_URL=http://localhost:8080/api
VITE_WS_URL=ws://localhost:8080/ws

# Development Settings - Optimized for Performance
VITE_ENABLE_API_LOGGING=false
VITE_ENABLE_MOCK_DATA=true
VITE_ENABLE_HEALTH_CHECK=false

# Refresh Intervals - Increased to reduce overhead
VITE_REFRESH_INTERVALS_LIVE_FEED=5000
VITE_REFRESH_INTERVALS_KPIS=10000
VITE_REFRESH_INTERVALS_HEATMAP=30000
VITE_REFRESH_INTERVALS_ALERTS=10000

# Feature Flags - Disabled for performance
VITE_ENABLE_WEBSOCKET=false
VITE_ENABLE_REAL_TIME_UPDATES=false
VITE_ENABLE_EXPORT_FEATURES=false

# Debug Settings - All disabled for performance
VITE_DEBUG_MODE=false
VITE_SHOW_PERFORMANCE_METRICS=false
VITE_CONSOLE_LOG_LEVEL=error
`;

const envPath = path.join(process.cwd(), '.env.development');
fs.writeFileSync(envPath, optimizedEnv);
console.log('✅ Created optimized .env.development');

console.log('\n🎯 Performance Optimization Complete!');
console.log('\n📋 Next Steps:');
console.log('1. Run: npm run clean');
console.log('2. Run: npm run dev:fast');
console.log('3. Monitor performance in browser dev tools');
console.log('\n💡 Tips:');
console.log('- Disable browser extensions while testing');
console.log('- Use Chrome DevTools Performance tab');
console.log('- Monitor Network tab for API calls');
console.log('- Check Memory tab for leaks');
