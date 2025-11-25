import { Server as SocketServer } from "socket.io";

export default defineNitroPlugin((nitroApp) => {
  const engine = nitroApp.h3App.websocket;

  nitroApp.hooks.hook("request", (event) => {
    // @ts-ignore
    if (!event.node.req.socket.server._io) {
      // @ts-ignore
      const httpServer = event.node.req.socket.server;
      const io = new SocketServer(httpServer, {
        path: "/api/socket.io",
        cors: {
          origin: "*",
        },
      });

      let activeSessions = 0;

      io.on("connection", (socket) => {
        activeSessions++;
        console.log("Client connected. Total:", activeSessions);

        io.emit("sessions-count", activeSessions);

        socket.on("disconnect", () => {
          activeSessions--;
          io.emit("sessions-count", activeSessions);
          console.log("Client disconnected. Total:", activeSessions);
        });
      });

      // @ts-ignore
      event.node.req.socket.server._io = io;
    }
  });
});
