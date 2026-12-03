
export const config = {
  port: 5175,
  kick: {
    clientId: process.env.KICK_CLIENT_ID,
    clientSecret: process.env.KICK_CLIENT_SECRET,
    redirectUri: "http://localhost:5175",
    scopes: ["channel:read"],
  },
};

