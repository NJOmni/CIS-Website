// ========================================
// Common.js - 共享函数库
// 所有页面引用此文件
// ========================================

// ===== 配置 =====
var ROLE_ACCESS = {
  member: ['announce', 'myRecord', 'homework', 'roster', 'devices'],
  secretary: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'file', 'devices', 'other'],
  generalAffairs: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'file', 'devices', 'other'],
  treasurer: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'fee', 'financeReport', 'financeReports', 'file', 'devices'],
  auditor: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'fee', 'financeReport', 'financeReports', 'file', 'devices'],
  publicRelations: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'file', 'devices', 'other'],
  discipline: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'file', 'devices', 'other'],
  educationAll: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'file', 'dashboard', 'log', 'eduGroup', 'devices'],
  president: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'absence', 'fee', 'financeReport', 'financeReports', 'file', 'dashboard', 'log', 'eduGroup', 'devices', 'other'],
  vicePresident: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'absence', 'fee', 'financeReport', 'financeReports', 'file', 'dashboard', 'log', 'eduGroup', 'devices', 'other'],
  memberVP: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'absence', 'fee', 'financeReport', 'financeReports', 'file', 'dashboard', 'log', 'eduGroup', 'devices', 'other'],
  pastPresident: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'absence', 'fee', 'financeReport', 'financeReports', 'file', 'dashboard', 'log', 'eduGroup', 'devices', 'other'],
  consultant: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'absence', 'fee', 'financeReport', 'financeReports', 'file', 'dashboard', 'log', 'eduGroup', 'devices', 'other'],
  server: ['announce', 'myRecord', 'homework', 'roster', 'attendance', 'sessions', 'gradeHomework', 'score', 'absence', 'fee', 'financeReport', 'financeReports', 'file', 'dashboard', 'log', 'eduGroup', 'devices', 'other']
};

var ROLE_LABELS = {
  member: { cn: '会员', en: 'Member' },
  secretary: { cn: '行政理事-文书', en: 'Admin - Secretary' },
  generalAffairs: { cn: '行政理事-总务', en: 'Admin - General Affairs' },
  treasurer: { cn: '行政理事-财政', en: 'Admin - Treasurer' },
  auditor: { cn: '行政理事-查账', en: 'Admin - Auditor' },
  publicRelations: { cn: '行政理事-公关', en: 'Admin - Public Relations' },
  discipline: { cn: '行政理事-纪律', en: 'Admin - Discipline' },
  educationAll: { cn: '文教理事', en: 'Education Officer' },
  president: { cn: '领导层-会长', en: 'Leadership - President' },
  vicePresident: { cn: '领导层-文教副会长', en: 'Leadership - VP Education' },
  memberVP: { cn: '领导层-会员副会长', en: 'Leadership - VP Membership' },
  pastPresident: { cn: '领导层-卸任会长', en: 'Leadership - Past President' },
  consultant: { cn: '领导层-顾问', en: 'Leadership - Consultant' },
  server: { cn: '最高管理权限-服务器管理员', en: 'Super Admin - Server Manager' }
};

var ROLE_BADGE_CLASSES = {
  member: 'role-member',
  secretary: 'role-secretary',
  generalAffairs: 'role-generalAffairs',
  treasurer: 'role-treasurer',
  auditor: 'role-auditor',
  publicRelations: 'role-publicRelations',
  discipline: 'role-discipline',
  educationAll: 'role-educationAll',
  president: 'role-president',
  vicePresident: 'role-vicePresident',
  memberVP: 'role-memberVP',
  pastPresident: 'role-pastPresident',
  consultant: 'role-consultant',
  server: 'role-server'
};

var currentUser = null;
var currentLang = 'zh';
var appInitialized = false;

// ===== DOM 工具 =====
function $id(id) { return document.getElementById(id); }
function safeText(id, text) { var el = $id(id); if (el) el.textContent = text; }
function safeDisplay(id, value) { var el = $id(id); if (el) el.style.display = value; }
function safeClass(id, className) { var el = $id(id); if (el) el.className = className; }

// ===== localStorage =====
function lsGet(key, def) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(def !== undefined ? def : [])); } catch(e) { return def !== undefined ? def : []; }
}
function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {} }

// ===== 操作日志 =====
function addLog(action, details) {
  try {
    var logs = lsGet('cis_logs', []);
    logs.unshift({ id: Date.now(), action: action, details: details, who: currentUser ? currentUser.name + ' (' + currentUser.id + ')' : '系统', whoRole: currentUser ? currentUser.role : '', timestamp: new Date().toISOString() });
    lsSet('cis_logs', logs);
  } catch(e) {}
}

function getRoleById(id) {
  try {
    var manualRoles = JSON.parse(localStorage.getItem('cis_member_roles') || '{}');
    if (manualRoles[id]) return manualRoles[id];
  } catch(e) {}
  var idLower = id.toLowerCase();
  if (idLower === 'server') return 'server';
  if (idLower === 'csgta') return 'consultant';
  if (idLower.startsWith('sc')) return 'secretary';
  if (idLower.startsWith('ga')) return 'generalAffairs';
  if (idLower.startsWith('tr')) return 'treasurer';
  if (idLower.startsWith('au')) return 'auditor';
  if (idLower.startsWith('pr')) return 'publicRelations';
  if (idLower.startsWith('js')) return 'discipline';
  if (idLower.startsWith('jy')) return 'educationAll';
  if (idLower.startsWith('jyzh')) return 'president';
  if (idLower.startsWith('jyfz')) return 'vicePresident';
  if (idLower.startsWith('hyfz')) return 'memberVP';
  if (idLower.startsWith('rzh')) return 'pastPresident';
  if (idLower.startsWith('cs')) return 'consultant';
  return 'member';
}

// ===== 语言与主题 =====
function toggleLang() {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('cis_lang', currentLang);
  updateLanguageDisplay();
}

function toggleTheme() {
  var isDark = document.body.classList.contains('lang-dark');
  if (isDark) {
    document.body.classList.remove('lang-dark');
    localStorage.setItem('cis_theme', 'light');
  } else {
    document.body.classList.add('lang-dark');
    localStorage.setItem('cis_theme', 'dark');
  }
}

function initTheme() {
  var savedTheme = localStorage.getItem('cis_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('lang-dark');
  }
}

function updateLanguageDisplay() {
  var isDark = document.body.classList.contains('lang-dark');
  document.body.className = (isDark ? 'lang-dark ' : '') + 'lang-' + currentLang;
  document.querySelectorAll('.cn-only').forEach(function(el) { el.style.display = currentLang === 'zh' ? 'inline' : 'none'; });
  document.querySelectorAll('.en-only').forEach(function(el) { el.style.display = currentLang === 'en' ? 'inline' : 'none'; });
}

// ===== 登出 =====
function logout() {
  localStorage.removeItem('cis_user');
  appInitialized = false;
  window.location.href = 'login.html';
}

// ===== 打印 =====
function printSection(sectionId) {
  var content = $id(sectionId).innerHTML;
  var pw = window.open('', '_blank');
  pw.document.write('<html><head><title>Print</title><style>body{font-family:Arial;padding:20px}table{border-collapse:collapse;width:100%;margin-top:20px}th,td{border:1px solid #000;padding:8px;text-align:left;font-size:13px}th{background:#f0f0f0}.no-print,.btn,nav,header{display:none}</style></head><body><h2>创造与发明学会</h2>' + content + '</body></html>');
  pw.document.close();
  pw.onload = function() { pw.print(); pw.close(); };
}

// ===== 认证检查 =====
function checkAuth() {
  var userStr = localStorage.getItem('cis_user');
  if (!userStr) {
    window.location.href = 'login.html';
    return false;
  }
  currentUser = JSON.parse(userStr);
  return true;
}

// ===== 顶部导航 =====
function buildTopbar(currentPage) {
  if (!currentUser) return '';

  var roleLabel = ROLE_LABELS[currentUser.role] ? (currentLang === 'zh' ? ROLE_LABELS[currentUser.role].cn : ROLE_LABELS[currentUser.role].en) : currentUser.role;

  var isDark = document.body.classList.contains('lang-dark') ? 'lang-dark' : '';

  return '<div class="topbar-left">' +
    '<img src="logo.png" alt="CIS Logo" class="app-logo" onerror="this.style.display=\'none\'">' +
    '<div class="app-title" style="font-size:1.1rem; line-height:1.2;">' +
    '<span class="cn-only" style="display:block;">创造与发明学会</span>' +
    '<span class="en-only" style="display:block;">Creative Invention Society</span>' +
    '</div>' +
    '</div>' +
    '<div class="user-info">' +
    '<span id="userName"></span>' +
    '<span id="userRole" class="user-badge"></span>' +
    '</div>' +
    '<div style="display:flex; align-items:center; gap:8px;">' +
    '<button class="lang-toggle" onclick="toggleLang()">' +
    '<span class="cn-only">English</span><span class="en-only">中文</span>' +
    '</button>' +
    '<button class="lang-toggle" onclick="toggleTheme()">' +
    '<span class="cn-only">暗黑模式</span><span class="en-only">Dark Mode</span>' +
    '</button>' +
    '<button class="btn btn-outline" style="padding:6px 14px; font-size:0.85rem;" onclick="logout()">' +
    '<span class="cn-only">登出</span><span class="en-only">Sign Out</span>' +
    '</button>' +
    '</div>';
}

// ===== 初始化 =====
function initApp(pageId) {
  if (!checkAuth()) return;
  initTheme();
  updateLanguageDisplay();

  var topbar = $id('topbar');
  if (topbar) topbar.innerHTML = buildTopbar(pageId);
  safeText('userName', currentUser.name);
  safeText('userRole', currentLang === 'zh' ? ROLE_LABELS[currentUser.role].cn : ROLE_LABELS[currentUser.role].en);
  safeClass('userRole', 'user-badge ' + ROLE_BADGE_CLASSES[currentUser.role]);
}
