import mongoose from 'mongoose';


export async function connectMongo(uri: string) {
    if (!uri) throw new Error('Missing MONGODB_URI');
    await mongoose.connect(uri);
    return mongoose.connection;
}