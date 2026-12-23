import { Db, MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || 'control_center';

declare global {
  // eslint-disable-next-line no-var
  var controlCenterMongoClient: Promise<MongoClient> | undefined;
}

const clientPromise = uri
  ? (global.controlCenterMongoClient ||= new MongoClient(uri).connect())
  : undefined;

export async function getMongoDb(): Promise<Db | null> {
  if (!clientPromise) return null;
  try {
    return (await clientPromise).db(databaseName);
  } catch (error) {
    console.warn('MongoDB unavailable; using local queue fallback.', error);
    return null;
  }
}
