"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const morgan_1 = __importDefault(require("morgan"));
const envs_1 = require("./config/envs");
const users_1 = __importDefault(require("./routes/users"));
const appointments_1 = __importDefault(require("./routes/appointments"));
const server_1 = __importDefault(require("./server"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, morgan_1.default)('dev'));
app.use('/users', users_1.default);
app.use('/appointments', appointments_1.default);
server_1.default.listen(envs_1.PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${envs_1.PORT}`);
});
