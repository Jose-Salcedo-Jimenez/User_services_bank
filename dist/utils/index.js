"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendUserRegisteredEvent = sendUserRegisteredEvent;
const client_sqs_1 = require("@aws-sdk/client-sqs");
const sqsClient_1 = require("../config/sqsClient");
const USER_EVENTS_QUEUE = process.env.USER_EVENTS_QUEUE;
async function sendUserRegisteredEvent(user) {
    const event = {
        type: "UserRegistered",
        timestamp: new Date().toISOString(),
        payload: {
            name: user.name,
            lastName: user.lastname,
            email: user.email,
            documentNumber: user.documentNumber
        },
    };
    const command = new client_sqs_1.SendMessageCommand({
        QueueUrl: USER_EVENTS_QUEUE,
        MessageBody: JSON.stringify(event),
    });
    await sqsClient_1.sqsClient.send(command);
}
