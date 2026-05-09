"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisCacheProvider = void 0;
const config_1 = require("../../../config");
const redis_service_1 = require("./redis.service");
exports.redisCacheProvider = new redis_service_1.ReadisCacheProvider({
    url: config_1.REDIS_URL
});
