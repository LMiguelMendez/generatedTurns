import { DataSource, Repository } from "typeorm"
import { User } from "../entities/User.entity"
import { Credential } from "../entities/credential.entity"
import { Appointment } from "../entities/appointment.entity"
import { config } from "./envs"


export const AppDataSource = new DataSource({
    type: "postgres",
    host: config.DB_HOST,
    port: config.DB_PORT,
    username: config.DB_USERNAME,
    password: config.DB_PASSWORD,
    database: config.DB_NAME,
    synchronize: config.DB_SYNC,
    dropSchema: config.DB_DROPSCHEMA,
    logging: ["error"],
    entities: ["src/entities/**/*.ts"],
})

export const UserModel: Repository<User> = AppDataSource.getRepository(User)
export const CredentialModel: Repository<Credential> = AppDataSource.getRepository(Credential)
export const AppointmentModel: Repository<Appointment> = AppDataSource.getRepository(Appointment)