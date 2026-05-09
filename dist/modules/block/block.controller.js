"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const block_service_1 = __importDefault(require("./block.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.post("/:blockedId", async (req, res, next) => {
    await block_service_1.default.blockUser(new mongoose_1.Types.ObjectId("69e9023a83d68ae48edfca18"), new mongoose_1.Types.ObjectId(req.params.blockedId));
    return res.sendStatus(204);
});
exports.default = router;
