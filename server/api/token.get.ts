import jwt from "jsonwebtoken";

export default defineEventHandler(async () => {
  const config = useRuntimeConfig();

  const token = jwt.sign({ role: "guest" }, config.jwtSecret);

  return { token };
});
