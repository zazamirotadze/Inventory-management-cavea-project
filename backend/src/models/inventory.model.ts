import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface Item {
  id: number;
  name: string;
  location: string;
  price: number;
}

interface InitItem extends Optional<Item, 'id'> {}

export class Inventory extends Model<Item, InitItem> implements Item {
  public id!: number;
  public name!: string;
  public location!: string;
  public price!: number;

  public readonly createdAt!: Date;
}

Inventory.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,                 
    tableName: 'inventories',  
    timestamps: true,     
    updatedAt: false
  }
);