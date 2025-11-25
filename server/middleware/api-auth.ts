import jwt from "jsonwebtoken";
import { getHeader } from "h3";

export default defineEventHandler((event) => {
  if (!event.path.startsWith("/api") || event.path.startsWith("/api/token"))
    return;

  const config = useRuntimeConfig();

  const auth = getHeader(event, "authorization");
  if (!auth) {
    throw createError({
      statusCode: 401,
      statusMessage: "No token provided",
    });
  }

  const token = auth.replace("Bearer ", "");

  try {
    jwt.verify(token, config.jwtSecret);
  } catch (err) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid token",
    });
  }
});
