// Dynamic config lives in app.json. This file exists so agents can later
// inject environment-specific values without rewriting native projects.
const appJson = require('./app.json');

module.exports = appJson;
