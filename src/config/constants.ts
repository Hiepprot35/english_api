export const ENV = {
  JWT_SECRET_ACCESS: process.env.JWT_SECRET_ACCESS || 'your_secret_key',
  JWT_SECRET_REFRESH: process.env.JWT_SECRET_REFRESH || 'your_secret_key',
  ACCESS_TOKEN_EXPIRE: process.env.EXPRESS_ACCESS_TOKEN || '7d',
  REFRESH_TOKEN_EXPIRE: process.env.EXPRESS_REFRESH_TOKEN || '7d',
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_USERNAME: process.env.DB_USERNAME || 'postgres',
  DB_DATABASE: process.env.DB_DATABASE || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_PORT: Number(process.env.DB_PORT) || 5432,
};
