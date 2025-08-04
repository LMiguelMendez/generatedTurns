import { config } from "./config/envs";
import server from "./server";
import "reflect-metadata";
import { AppDataSource } from "./config/AppDataSource";

AppDataSource.initialize()
  .then(() => {
    console.log("Base de datos conectada");
    server.listen(config.PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${config.PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Error al conectar con la base de datos:", error);
    process.exit(1);
  });
