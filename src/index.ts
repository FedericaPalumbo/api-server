//questo index serve solo ad avviare il server

import { createServer } from 'node:http';
import app from './app';
const server = createServer(app);

server.listen(3000);

