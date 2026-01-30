import { DataTypes } from "sequelize";
import { sequelize } from "../configs/db.config.js";


export const Crud = sequelize.define("Crud", {
    // Add primary key
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // Fix data types and add constraints
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    // Add back mobile and age with correct types
    mobile: {
        type: DataTypes.STRING(20)
    },
    age: {
        type: DataTypes.INTEGER,
        validate: {
            min: 0,
            max: 120
        }
    }
    
}, {
    // Add model options
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    underscored: true
});






