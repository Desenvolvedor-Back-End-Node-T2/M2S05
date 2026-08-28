import { sign, verify } from "jsonwebtoken";

export function generateToken(payload: any) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET não encontrada");
  }

  return sign(payload, process.env.JWT_SECRET, {
    expiresIn: "8h",
    issuer: 'Senai',
  });
}


export function verifyToken(token: string) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET não encontrada");
  }

  return verify(token, process.env.JWT_SECRET, {
    issuer: 'Senai',
  });
}
