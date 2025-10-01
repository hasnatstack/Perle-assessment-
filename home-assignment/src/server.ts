import dotenv from 'dotenv';
dotenv.config();
import app from './index.js';
import { connectMongo } from './db.js';


const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || '';


(async () => {
try {
await connectMongo(MONGODB_URI);
app.listen(PORT, () => console.log(`Perle Segmentation API running on :${PORT}`));
} catch (err) {
console.error('Failed to start server', err);
process.exit(1);
}
})();