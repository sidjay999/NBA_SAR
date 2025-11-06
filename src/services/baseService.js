import { connectToDatabase, closeConnection } from '../config/db';

export class BaseService {
  constructor(collectionName) {
    this.collectionName = collectionName;
  }

  async getCollection() {
    const { db } = await connectToDatabase();
    return db.collection(this.collectionName);
  }

  async create(document) {
    const collection = await this.getCollection();
    const result = await collection.insertOne({
      ...document,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return result.insertedId;
  }

  async findById(id) {
    const collection = await this.getCollection();
    return collection.findOne({ _id: id });
  }

  async find(query = {}, options = {}) {
    const collection = await this.getCollection();
    const { skip = 0, limit = 100, sort = { _id: -1 }, projection } = options;
    
    const cursor = collection
      .find(query, { projection })
      .skip(skip)
      .limit(limit)
      .sort(sort);
      
    return cursor.toArray();
  }

  async update(id, updates) {
    const collection = await this.getCollection();
    const result = await collection.updateOne(
      { _id: id },
      { 
        $set: { 
          ...updates,
          updatedAt: new Date() 
        } 
      }
    );
    return result.modifiedCount;
  }

  async delete(id) {
    const collection = await this.getCollection();
    const result = await collection.deleteOne({ _id: id });
    return result.deletedCount;
  }

  async close() {
    await closeConnection();
  }
}
