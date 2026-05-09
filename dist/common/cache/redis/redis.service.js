"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadisCacheProvider = void 0;
const redis_1 = require("redis");
class ReadisCacheProvider {
    client;
    constructor(config) {
        this.client = (0, redis_1.createClient)(config);
        this.client.connect().catch((err) => {
            console.log(err);
        });
    }
    async get(key) {
        return await this.client.get(key);
    }
    async set(key, value, ttlSeconds) {
        if (ttlSeconds) {
            await this.client.set(key, value, { EX: ttlSeconds });
        }
        await this.client.set(key, value);
    }
    async delete(key) {
        await this.client.del(key);
    }
    async addToSet(key, value) {
        await this.client.sAdd(key, value);
    }
    async rmSet(key, value) {
        const number = await this.client.sRem(key, value);
        return number ? true : false;
    }
    async getAllSet(key) {
        return await this.client.sMembers(key);
    }
}
exports.ReadisCacheProvider = ReadisCacheProvider;
