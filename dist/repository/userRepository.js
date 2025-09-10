"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveUser = saveUser;
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const dynamoClient_1 = require("../config/dynamoClient");
const USER_TABLE = process.env.USER_TABLE || "NONI";
async function saveUser(user) {
    const command = new lib_dynamodb_1.PutCommand({
        TableName: USER_TABLE,
        Item: user,
        ConditionExpression: "attribute_not_exists(documentNumber)"
    });
    await dynamoClient_1.dynamodbClient.send(command);
}
