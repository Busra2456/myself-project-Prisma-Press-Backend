import dotenv from "dotenv"
import path from "path";
dotenv.config()
export default{
port : process.env.PORT,
database_url : process.env.DATABASE_URL,
app_url :process.env.APP_URL,
bcrypt_salt_rounds : process.env.BCRYPT_SALT_ROUNDS
}