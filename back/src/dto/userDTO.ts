import {Credential} from '../entities/credential.entity';

export interface CreateUserDTO {
    name: string;
    email: string;
    birthdate: string;  
    nDni: string;
    username: string;
    password: string;
}

export interface UserResponseDTO {
    id: number;
    name: string;
    email: string;
    birthdate: Date;
    nDni: number;
    credentials: Credential;
}

export interface getAllUsersResponseDTO {
    id: number;
    name: string;
    email: string;
    birthdate: Date;
    nDni: number;
    credentials: Credential;
}

export interface LoginUserDTO {
    username: string;
    password: string;
}

export interface LoginResponseDTO {
    id: number;
    name: string;
    email: string;
    birthdate: Date;
    nDni: number;
}