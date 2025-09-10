import { APIGatewayProxyHandler } from "aws-lambda";
import { registerUserService } from "../services/userServices";

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const body = event.body ? JSON.parse(event.body) : {};

    const newUser = await registerUserService(body);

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
  } catch (err: any) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
