import { Router } from 'express';
import { getAllUsers, getUserById, registerUser, loginUser } from '../controllers/userController';

const usersRoutes = Router();

usersRoutes.get('/', getAllUsers);
usersRoutes.get('/:id', getUserById);
usersRoutes.post('/register', registerUser);
usersRoutes.post('/login', loginUser);

export default usersRoutes;
