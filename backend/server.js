const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './src/config/.env') });

// Import Destructured DB object from db.js file
const { db } = require('../backend/src/config/db');
// Import the app.js to use for logic in server.
const server = require('./src/app');

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || "127.0.0.1";

// console.log(DATA_FILE);

// const appDir = path.dirname(require.main.path);

server.listen(PORT, HOST, async () => {
    try {
        // establish connection to an existing database
        await db.authenticate();
        console.log('Conn has been established successfully!');

        // syncs all of our schemas to the database
        await db.sync({
            force: false,
        });

        console.log(`[server] listening on ${HOST}:${PORT}`)
        console.log(`[database] running`);
    }
    catch (err) {
        console.log(`Error to Connect to DB \n ${err}`);
    }
});

