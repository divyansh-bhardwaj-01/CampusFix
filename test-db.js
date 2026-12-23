import 'dotenv/config';
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);

try {
    await client.connect();
    console.log('MongoDB connection successful!');

    const db = client.db('college');
    console.log('Database:', db.databaseName);

    await client.close();
} catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exitCode = 1;
}