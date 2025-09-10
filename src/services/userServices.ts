import { saveUser, User } from "../repository/userRepository";
import { hashPassword } from "../utils/hashPassword";
import { sendUserRegisteredEvent } from "../utils";

export async function registerUserService(data:any):Promise<User> {
    if(!data.name || !data.lastName || !data.email || !data.password || !data.documentNumber){
        throw new Error("Missing required fields");
    }

    const hashedPassword = await hashPassword(data.password);

    const newUser: User = {
        name: data.name,
        lastname: data.lastName,
        email: data.email,
        password: hashedPassword,
        documentNumber: data.documentNumber
    }
    await saveUser(newUser);

    //Emitimos el evento a SQS
    await sendUserRegisteredEvent(newUser);
    return newUser
}