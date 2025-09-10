"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dynamodbClient = exports.client = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
exports.client = new client_dynamodb_1.DynamoDBClient({ region: process.env.AWS_REGION || "us-east-2" });
exports.dynamodbClient = lib_dynamodb_1.DynamoDBDocumentClient.from(exports.client);
