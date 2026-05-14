import { Request, Response } from "express";
import { body } from "express-validator";
import User from "../models/User";
import slug from "slug";
import { Error } from "mongoose";
import { checkPassword, hashPassword } from "../utils/auth";

export const createAccount = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const userExists = await User.findOne({ email }); //busca los emails registrados en la base de datos
  if (userExists) {
    const error = new Error("El usuario ya esta registrado");
    return res.status(409).json({ error: error.message });
  }

  const handle = slug(req.body.handle, "");
  const handleExist = await User.findOne({ handle }); //busca los emails registrados en la base de datos
  if (handleExist) {
    const error = new Error("El nombre de usuario ya esta registrado");
    return res.status(409).json({ error: error.message });
  }
  const user = new User(req.body);
  user.password = await hashPassword(password);
  user.handle = handle;
  await user.save();
  res.status(201).send("Registro creado correctamente");
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  //revisar si el usuario existe
  const user = await User.findOne({ email }); //busca los emails registrados en la base de datos
  if (!user) {
    const error = new Error("El usuario no existe");
    return res.status(404).json({ error: error.message });
  }

  //comprobar el password
  const isPasswordCorrect = await checkPassword(password, user.password);
  if (!isPasswordCorrect) {
    const error = new Error("Password incorrecto");
    return res.status(401).json({ error: error.message });
  }

  res.send("autentificado");
};
