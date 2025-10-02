const app = require('./app');

// Note: static files are served by Apache from public_html.
// This Node app is mounted at /api via Passenger.
const port = process.env.PORT || 3000;
app.listen(port, () => console.log('UNHS API listening on', port));
