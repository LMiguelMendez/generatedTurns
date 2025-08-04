import "dotenv/config";

interface IConfig {
    PORT: number;
    DB_HOST: string | undefined;
    DB_PORT: number | undefined;
    DB_USERNAME: string | undefined;
    DB_PASSWORD: string | undefined;
    DB_NAME: string | undefined;
    DB_SYNC: boolean | undefined;
    DB_DROPSCHEMA: boolean | undefined;
    DB_LOG: boolean | undefined;
}


export const config: IConfig ={
    PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
    DB_HOST:  process.env.DB_HOST,
    DB_PORT:  process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
    DB_USERNAME: process.env.DB_USERNAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    DB_SYNC: process.env.DB_SYNC ? process.env.DB_SYNC === 'true' : undefined,
    DB_DROPSCHEMA: process.env.DB_DROPSCHEMA ? process.env.DB_DROPSCHEMA === 'true' : undefined,
    DB_LOG: process.env.DB_LOG ? process.env.DB_DROPSCHEMA === 'true': true,
}


