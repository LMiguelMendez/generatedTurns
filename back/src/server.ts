import  Express, { Application }  from "express";
import morgan from 'morgan';
import cors from 'cors';
import router from "./routes/index";

const server:Application = Express();

server.use(Express.json());
server.use(morgan('dev'));
server.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

server.use(router);

export default server;