#!/usr/bin/env node

/**
 * Скрипт для настройки монорепозитория shop
 * Запуск: node scripts/setup.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Настройка монорепозитория shop...\n');

// Проверка Node.js версии
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.error('❌ Требуется Node.js версии 18 или выше');
  console.error(`   Текущая версия: ${nodeVersion}`);
  process.exit(1);
}

console.log(`✅ Node.js версия: ${nodeVersion}`);

// Проверка npm версии
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm версия: ${npmVersion}`);
} catch (error) {
  console.error('❌ npm не найден');
  process.exit(1);
}

// Проверка существования папок
const requiredFolders = ['shop-frontend', 'shop-backend'];
const missingFolders = requiredFolders.filter(
  (folder) => !fs.existsSync(folder),
);

if (missingFolders.length > 0) {
  console.error('❌ Отсутствуют необходимые папки:');
  missingFolders.forEach((folder) => console.error(`   - ${folder}`));
  process.exit(1);
}

console.log('✅ Все необходимые папки найдены');

// Установка зависимостей
console.log('\n📦 Установка зависимостей...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Зависимости установлены');
} catch (error) {
  console.error('❌ Ошибка при установке зависимостей');
  process.exit(1);
}

// Проверка TypeScript
console.log('\n🔍 Проверка TypeScript конфигурации...');
try {
  execSync('npx tsc --version', { stdio: 'pipe' });
  console.log('✅ TypeScript настроен');
} catch (error) {
  console.warn('⚠️  TypeScript не найден, но это не критично');
}

// Финальная проверка
console.log('\n🎯 Финальная проверка...');
try {
  // Проверяем, что можно собрать backend
  execSync('npm run build:backend', { stdio: 'pipe' });
  console.log('✅ Backend собирается корректно');
} catch (error) {
  console.warn('⚠️  Backend не собирается, проверьте зависимости');
}

console.log('\n🎉 Настройка завершена!');
console.log('\n📋 Следующие шаги:');
console.log('   1. npm run dev          - Запустить в режиме разработки');
console.log('   2. npm run build        - Собрать для продакшена');
console.log('   3. npm run lint         - Проверить код');
console.log('\n📖 Документация:');
console.log('   - README.md            - Информация о проекте');
console.log('\n🌐 После запуска npm run dev:');
console.log('   - Frontend: http://localhost:5173');
console.log('   - Backend:  http://localhost:3001');
