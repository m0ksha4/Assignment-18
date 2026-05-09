"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessToken = generateAccessToken;
exports.generateRefreshToken = generateRefreshToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../../config");
function generateAccessToken(payload) {
    jsonwebtoken_1.default.sign(payload, config_1.ACCESS_TOKEN_SECRET, { expiresIn: "1h" });
}
function generateRefreshToken(payload) {
    jsonwebtoken_1.default.sign(payload, config_1.SECRET_REFRESH, { expiresIn: '1y' });
}
