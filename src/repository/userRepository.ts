import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { dynamodbClient } from "../config/dynamoClient";

const USER_TABLE = process.env.USER_TABLE || "NONI";

export interface User{
    name: string;
    lastname: string;
    email: string;
    password: string;
    documentNumber: string;
}

export async function saveUser(user: User): Promise <void>{
    const command = new PutCommand({
        TableName: USER_TABLE,
        Item: user,
        ConditionExpression: "attribute_not_exists(documentNumber)"
    });

    await dynamodbClient.send(command)
}