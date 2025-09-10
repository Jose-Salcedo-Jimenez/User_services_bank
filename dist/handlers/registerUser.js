"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const userServices_1 = require("../services/userServices");
const handler = async (event) => {
    try {
        const body = event.body ? JSON.parse(event.body) : {};
        const newUser = await (0, userServices_1.registerUserService)(body);
        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "User registered successfully",
                user: {
                    name: newUser.name,
                    lastName: newUser.lastname,
                    email: newUser.email,
                    documentNumber: newUser.documentNumber,
                },
            }),
        };
    }
    catch (err) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: err.message }),
        };
    }
};
exports.handler = handler;
