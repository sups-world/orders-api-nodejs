const envLoader = {
  port: process.env.SERVER_PORT || 2500,
  database: {
    host: process.env.HOST || "localhost11",
    port: process.env.PORT || 5430,
    databaseName: process.env.DATABASE || "databaseName",
    dbUser: process.env.DB_USER || "username",
    password: process.env.PASSWORD || "password",
  },
  redis: {
    host: process.env.REDIS_HOST || "localhost11",
    port: process.env.REDIS_PORT || 2000,
  },
};

export default envLoader;
