import dotenv from "dotenv";
dotenv.config();
import { Sequelize, Model } from "sequelize";

  // OR using connection string
  const sequelize = new Sequelize(
    "postgres://postgres:postgres123@localhost:5432/express_db",
  );

export const dbConnection = async () => {
  // Test connection
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL connected via Sequelize");
  } catch (error) {
    console.error("Connection failed:", error.message);
    process.exit(1);
  }
};

export  {  sequelize };
