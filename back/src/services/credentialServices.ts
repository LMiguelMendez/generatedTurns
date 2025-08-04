import Icredential from "../interfaces/ICredential";
import { Credential } from "../entities/credential.entity";
import { CredentialModel } from "../config/AppDataSource";
import { error } from "console";
import { EntityManager } from "typeorm";



export const createCredential = async (
  EntityManager: EntityManager,
  username: string,
  password: string
): Promise<Credential> => {

  const newCredential = EntityManager.create( Credential,{
    username: username,
    password: password,
  })
  const credetialSave = await EntityManager.save(newCredential);
  return credetialSave;
};

export const validateCredential = async (
  username: string,
  password: string
): Promise<Credential> => {
  try {
    const credentialFound:Credential | null = await CredentialModel.findOne({
      where: { username }
    });

    if (credentialFound?.password === password) {
      return credentialFound; 
    }
    else throw new Error("Credential invalidas");

  } catch (error) {
    console.error(error);
    throw new Error("Error validando las credenciales");
  }

};
