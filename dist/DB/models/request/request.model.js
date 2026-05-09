"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Request = void 0;
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    sender: { type: mongoose_1.Schema.Types.ObjectId, required: true, ref: "User" },
    receiver: { type: mongoose_1.Schema.Types.ObjectId, required: true, ref: "User" }
}, { timestamps: true });
exports.Request = (0, mongoose_1.model)("Request", schema);
