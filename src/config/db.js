import { MongoClient } from 'mongodb';

const uri = 'mongodb://localhost:27017/nba_assessment';
let cachedClient = null;
let cachedDb = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  try {
    await client.connect();
    const db = client.db('nba_assessment');
    
    // Test the connection
    await db.command({ ping: 1 });
    console.log('Successfully connected to MongoDB');
    
    cachedClient = client;
    cachedDb = db;
    
    return { client, db };
  } catch (error) {
    console.error('MongoDB connection error:', error);
    await client.close();
    throw error;
  }
}

export async function closeConnection() {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
    console.log('MongoDB connection closed');
  }
}

export const collections = {
  institutions: 'institutions',
  programs: 'programs',
  assessments: 'assessments',
  users: 'users',
  reports: 'reports'
};
