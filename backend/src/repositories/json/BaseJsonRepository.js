import fs from 'fs';
import path from 'path';
import { DATA_DIR, ensureDirectoriesExist } from '../../config/paths.js';

export class BaseJsonRepository {
  constructor(filename) {
    this.filePath = path.join(DATA_DIR, filename);
    this.initFile();
  }

  initFile() {
    ensureDirectoriesExist();
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  async _readData() {
    try {
      this.initFile();
      const content = await fs.promises.readFile(this.filePath, 'utf-8');
      return JSON.parse(content || '[]');
    } catch (error) {
      console.error(`Error reading ${this.filePath}:`, error);
      return [];
    }
  }

  async _writeData(data) {
    try {
      this.initFile();
      await fs.promises.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
      return true;
    } catch (error) {
      console.error(`Error writing ${this.filePath}:`, error);
      throw error;
    }
  }

  async findAll() {
    return this._readData();
  }

  async findById(id) {
    const items = await this._readData();
    return items.find((item) => String(item.id) === String(id)) || null;
  }

  async findOne(predicate) {
    const items = await this._readData();
    return items.find(predicate) || null;
  }

  async filter(predicate) {
    const items = await this._readData();
    return items.filter(predicate);
  }

  async create(item) {
    const items = await this._readData();
    items.unshift(item);
    await this._writeData(items);
    return item;
  }

  async update(id, updates) {
    const items = await this._readData();
    let updatedItem = null;
    const newItems = items.map((item) => {
      if (String(item.id) === String(id)) {
        updatedItem = { ...item, ...updates, updatedAt: new Date().toISOString() };
        return updatedItem;
      }
      return item;
    });

    if (updatedItem) {
      await this._writeData(newItems);
    }
    return updatedItem;
  }

  async delete(id) {
    const items = await this._readData();
    const filtered = items.filter((item) => String(item.id) !== String(id));
    const wasDeleted = filtered.length !== items.length;
    if (wasDeleted) {
      await this._writeData(filtered);
    }
    return wasDeleted;
  }

  async count(predicate = null) {
    const items = await this._readData();
    if (!predicate) return items.length;
    return items.filter(predicate).length;
  }
}
