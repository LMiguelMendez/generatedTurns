export interface CreateCredentialDTO {
    username: string;
    password: string;
}

export interface CredentialResponseDTO {
    id: number;
    username: string;
}

export interface ValidateCredentialDTO {
    username: string;
    password: string;
}