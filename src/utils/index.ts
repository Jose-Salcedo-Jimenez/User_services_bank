import {  SendMessageCommand } from "@aws-sdk/client-sqs";
import { sqsClient } from "../config/sqsClient";
import { User } from "../repository/userRepository";

const USER_EVENTS_QUEUE = process.env.USER_EVENTS_QUEUE;

export async function sendUserRegisteredEvent(user: User){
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

    const command = new SendMessageCommand({
        QueueUrl: USER_EVENTS_QUEUE,
        MessageBody: JSON.stringify(event),
    });

    await sqsClient.send(command)
}