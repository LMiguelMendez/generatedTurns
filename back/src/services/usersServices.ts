import { AppDataSource, UserModel } from "../config/AppDataSource";
import { createCredential, validateCredential } from "./credentialServices";
import {UserResponseDTO, CreateUserDTO, getAllUsersResponseDTO, LoginUserDTO} from "../dto/userDTO";
import {Credential } from "../entities/credential.entity";
import {User} from "../entities/User.entity";


export const getAllUsers = async (): Promise<getAllUsersResponseDTO[]> => {

  const users: User[] = await UserModel.find()
  return users;
};

export const getUserById = async (id: number): Promise<UserResponseDTO | undefined> => {
  const user: User | null = await UserModel.findOne({
    where: { id: id },
    relations: ['appointments'],
  });

  if (!user) {
    throw new Error(`el usuario con el id ${id} no existe`);
  }
  
    return user;
};

export const createUser = async (userData: CreateUserDTO): Promise <User> => {

    const transactionResult = AppDataSource.transaction(async (entityManager) =>{

        const credentialsId: Credential = await createCredential(
        entityManager,
        userData.username, 
        userData.password  
    )

        const newUser = entityManager.create(User,{
        name: userData.name,
        email: userData.email,
        birthdate: userData.birthdate,
        nDni: Number(userData.nDni),
        credentials: credentialsId,
    })
        
    await entityManager.save(newUser)
    return newUser;

    })

    return transactionResult;

};

 export const loginUserService = async (userCredentials: LoginUserDTO): Promise <User | null> =>{
  const credential:Credential = await validateCredential(userCredentials.username, userCredentials.password)

  const userFound: User | null = await UserModel.findOne({
    where: {credentials: { id: credential.id}},
  })

  return userFound;

} 
