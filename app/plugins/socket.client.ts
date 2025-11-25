import { io } from "socket.io-client";

export default defineNuxtPlugin(() => {
  const socket = io({
    path: "/api/socket.io",
    autoConnect: false,
  });

  return {
    provide: {
      socket,
    },
  };
});
