import { Request, Response } from "express";
import {getAllUsers as getAllUsersService, getUserById as getUserByIdService, createUser, loginUserService,} from "../services/usersServices";
import { validateCredential } from "../services/credentialServices";
import { User } from "../entities/User.entity";
import { CreateUserDTO, getAllUsersResponseDTO, LoginUserDTO, UserResponseDTO } from "../dto/userDTO";

export const getAllUsers = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const users: getAllUsersResponseDTO[] = await getAllUsersService();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(404).json({ message: "Error al obtener los usuarios" });
  }
};

export const getUserById = async (
  req: Request <{ id: string }>,
  res: Response
): Promise<void> => {
  let id: number | undefined;
  try {
    id = Number(req.params.id);
    const user: UserResponseDTO | undefined = await getUserByIdService(id);
    if (user) {
      res.status(200).json(user);
    }
  } catch (error) {
    console.error(error);
    res.status(404).json({ message: `Usuario con el id: ${id} no fue encontrado` });
  }
};

export const registerUser = async (
  req: Request<CreateUserDTO>,
  res: Response
): Promise<void> => {
  try {
    const { name, email, birthdate, nDni, username, password } = req.body;

    if (!name || !email || !birthdate || !nDni || !username || !password) {
      res.status(400).json({ message: "Faltan datos obligatorios" });
      return;
    }

    const newUser: User = await createUser(req.body);
    res.status(201).json(newUser);

  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "datos incorrectos" });
  }
};

export const loginUser = async (
  req: Request<LoginUserDTO>, 
  res: Response
): Promise<void> => {
  try {

    const user: User | null = await loginUserService(req.body);

    res.status(200).json(
      {
        login: true,
        user: user
      }
    );
} catch (error) {
    console.error(error);
    res.status(400).json({ message: "Faltan username o password" });};
};
