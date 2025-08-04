"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = exports.getUserById = exports.getAllUsers = void 0;
const getAllUsers = (req, res) => {
    res.send("Obtener todos los usuarios");
};
exports.getAllUsers = getAllUsers;
const getUserById = (req, res) => {
    res.send(`Detalle del usuario con id ${req.params.id}`);
};
exports.getUserById = getUserById;
const registerUser = (req, res) => {
    res.send("Registrar nuevo usuario");
};
exports.registerUser = registerUser;
const loginUser = (req, res) => {
    res.send("Login de usuario");
};
exports.loginUser = loginUser;
