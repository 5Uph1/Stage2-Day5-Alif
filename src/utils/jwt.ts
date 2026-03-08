import "dotenv/config";
import jwt  from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;

if (!JWT_SECRET) {          //anyar
  throw new Error("JWT_SECRET is not defined");
}

export interface UserPayload {
    id: number,
    name: string
}

export function signToken(payload: UserPayload){
    return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d"})
}

export function verifyToken(token: string){
    return jwt.verify(token, JWT_SECRET) as UserPayload
}