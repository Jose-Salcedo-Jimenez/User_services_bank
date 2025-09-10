"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUserService = registerUserService;
const userRepository_1 = require("../repository/userRepository");
const hashPassword_1 = require("../utils/hashPassword");
const utils_1 = require("../utils");
async function registerUserService(data) {
    if (!data.name || !data.lastName || !data.email || !data.password || !data.documentNumber) {
        throw new Error("Missing required fields");
    }
    const hashedPassword = await (0, hashPassword_1.hashPassword)(data.password);
    const newUser = {
        name: data.name,
        lastname: data.lastName,
        email: data.email,
        password: hashedPassword,
        documentNumber: data.documentNumber
    };
    await (0, userRepository_1.saveUser)(newUser);
    //Emitimos el evento a SQS
    await (0, utils_1.sendUserRegisteredEvent)(newUser);
    return newUser;
}
