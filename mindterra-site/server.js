const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const PROJECT_DIR = __dirname;

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.txt': 'text/plain'
};

const server = http.createServer((req, res) => {
  // Parse URL
  const parsedUrl = url.parse(req.url, true);
  let pathname = parsedUrl.pathname;

  // Prevenir acceso a directorios fuera del proyecto (seguridad)
  if (pathname.includes('..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Acceso denegado');
    return;
  }

  // Ruta por defecto
  if (pathname === '/') {
    pathname = '/index.html';
  }

  // Ruta del archivo
  const filePath = path.join(PROJECT_DIR, pathname);

  // Verificar que el archivo está dentro del directorio del proyecto
  const realPath = fs.realpathSync(PROJECT_DIR);
  const realFilePath = fs.realpathSync(filePath);

  if (!realFilePath.startsWith(realPath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Acceso denegado');
    return;
  }

  // Leer archivo
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Página no encontrada</h1>');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error del servidor');
      }
      return;
    }

    // Determinar tipo MIME
    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    // Enviar respuesta
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║  🌐 Servidor MindTerra ejecutándose                       ║
║                                                            ║
║  ✅ Dirección local: http://localhost:${PORT}             ║
║  ✅ IP LAN: http://<tu-ip-local>:${PORT}                  ║
║                                                            ║
║  Para compartir con compañeros:                           ║
║  1. Abre PowerShell y escribe: ipconfig                   ║
║  2. Busca "IPv4 Address" (algo como 192.168.x.x)          ║
║  3. Comparte: http://<tu-ip>:${PORT}                      ║
║                                                            ║
║  Presiona Ctrl+C para detener el servidor                 ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});
