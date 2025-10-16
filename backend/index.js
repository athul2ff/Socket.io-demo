import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server,{
    cors:{
        origin:'http://localhost:5173',
        methods: ["GET,POST"]
    }
});

io.on('connection', (socket) => {
    console.log("new client connected");

    socket.on("message", (msg) => {
        console.log("message : ", msg);

        io.emit("message", "Hello from Server")

    })

    socket.on("disconected", () => {
        console.log("disconected");

    })
})


server.listen('3000', () => {
    console.log('server is listenig port 3000');

})
