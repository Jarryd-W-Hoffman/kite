// Pest's browser plugin starts `playwright run-server` through Symfony
// Process, which closes the server's stdin straight away. The server shuts
// down when its stdin closes, so every browser test then fails to connect.
// Loaded through NODE_OPTIONS (see phpunit.xml), this gives the server a
// stdin that never closes. Pest still stops it with a signal when the run ends.
if (process.argv.includes('run-server')) {
    const { PassThrough } = require('node:stream');

    Object.defineProperty(process, 'stdin', {
        configurable: true,
        value: new PassThrough(),
    });
}
