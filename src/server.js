const app = require("./app.js");
const { connectDB } = require('./data/connection');

const PORT = 3056;

async function startServer() {
    try {
        await connectDB();  
        console.log('MongoDB połączone');

        app.listen(PORT, () => console.log(`Serwer działa: http://localhost:${PORT}`));

    } catch (err) {
        console.error('Błąd startu serwera:', err);
    }
}

startServer();