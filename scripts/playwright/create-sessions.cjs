const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const AUTH_DIR = path.resolve('scripts/playwright/.auth');

function apiPost(url, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const u = new URL(url);
    const client = u.protocol === 'https:' ? https : http;
    const req = client.request(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) },
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          resolve({ ok: res.statusCode < 400, data: json, status: res.statusCode });
        } catch (e) {
          resolve({ ok: false, data: null, status: res.statusCode, error: 'Invalid JSON response' });
        }
      });
    });
    req.on('error', (e) => resolve({ ok: false, data: null, error: e.message }));
    req.write(data);
    req.end();
  });
}

function createSessionFile(authFile, storageData) {
  fs.writeFileSync(authFile, JSON.stringify(storageData, null, 2));
  console.log(`  ✅ Sesion creada: ${path.basename(authFile)}`);
}

async function main() {
  console.log('=== VALIDACION DE CREDENCIALES VIA API ===\n');

  // Asegurar directorio
  if (!fs.existsSync(AUTH_DIR)) fs.mkdirSync(AUTH_DIR, { recursive: true });

  // 1. Dashboard CRM
  console.log('--- Dashboard CMS ---');
  const dashResp = await apiPost('http://localhost:3001/api/admin/login', {
    email: 'anibaljhamil@gmail.com',
    password: '72547410',
  });
  let dashToken = null;
  if (dashResp.ok) {
    dashToken = dashResp.data?.data?.token || dashResp.data?.token;
    console.log(`  Login: ✅ OK`);
    console.log(`  Token: ${dashToken ? '✅ Presente' : '❌ Ausente'}`);
    if (dashToken) {
      createSessionFile(path.join(AUTH_DIR, 'crm-admin.json'), {
        cookies: [],
        origins: [{ origin: 'http://localhost:3201', localStorage: [{ name: 'crm_token', value: dashToken }] }],
      });
    }
  } else {
    console.log(`  Login: ❌ ${dashResp.data?.error?.message || dashResp.data?.error || dashResp.error || 'Error desconocido'}`);
  }

  // 2. Admin Angular
  console.log('\n--- Administrador Angular ---');
  const adminResp = await apiPost('http://localhost:3000/pilar/auth/loginemail', {
    correo: 'anibaljhamil@gmail.com',
    contrasenia: '72547410',
  });
  let adminToken = null;
  if (adminResp.ok) {
    adminToken = adminResp.data?.token;
    console.log(`  Login: ✅ OK`);
    console.log(`  Token: ${adminToken ? '✅ Presente' : '❌ Ausente'}`);
    if (adminToken) {
      createSessionFile(path.join(AUTH_DIR, 'clinica-admin.json'), {
        cookies: [],
        origins: [{ origin: 'http://localhost:4200', localStorage: [{ name: 'token', value: adminToken }] }],
      });
    }
  } else {
    console.log(`  Login: ❌ ${adminResp.data?.error || adminResp.error || 'Error desconocido'}`);
  }

  // 3. Odontologo Angular
  console.log('\n--- Odontologo Angular ---');
  const odontResp = await apiPost('http://localhost:3000/pilar/auth/loginemail', {
    correo: 'rsalazar68@gmail.com',
    contrasenia: '20056897',
  });
  let odontToken = null;
  if (odontResp.ok) {
    odontToken = odontResp.data?.token;
    console.log(`  Login: ✅ OK`);
    console.log(`  Token: ${odontToken ? '✅ Presente' : '❌ Ausente'}`);
    if (odontToken) {
      createSessionFile(path.join(AUTH_DIR, 'odontologo.json'), {
        cookies: [],
        origins: [{ origin: 'http://localhost:4201', localStorage: [{ name: 'token', value: odontToken }] }],
      });
    }
  } else {
    console.log(`  Login: ❌ ${odontResp.data?.error || odontResp.error || 'Error desconocido'}`);
  }

  // Summary
  console.log('\n\n=== RESUMEN ===');
  const results = [
    { frontend: 'Dashboard CMS', ok: dashResp.ok && !!dashToken },
    { frontend: 'Administrador Angular', ok: adminResp.ok && !!adminToken },
    { frontend: 'Odontologo Angular', ok: odontResp.ok && !!odontToken },
  ];
  let ok = 0;
  for (const r of results) {
    console.log(`${r.ok ? '✅' : '❌'} ${r.frontend}`);
    if (r.ok) ok++;
  }
  console.log(`\n${ok}/${results.length} sesiones creadas correctamente`);
}

main().catch(console.error);
