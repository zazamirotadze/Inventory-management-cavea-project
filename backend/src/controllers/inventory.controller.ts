import { Request, Response } from 'express';
import { Inventory } from '../models/inventory.model';
import { WhereOptions } from 'sequelize';

export const getInventories = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = (page - 1) * limit;
    const { location, sortBy } = req.query;

    const whereClause: WhereOptions = {};

    if (location && location !== 'all') {
      whereClause.location = location;
    }

    let orderClause: any = [['name', 'ASC']]; 

    if (sortBy === 'price') {
      orderClause = [['price', 'ASC']]; 
    } else if (sortBy === 'name') {
      orderClause = [['name', 'ASC']]; 
    }

    const { count, rows } = await Inventory.findAndCountAll({
      where: whereClause,
      order: orderClause,
      limit: limit, 
      offset: offset 
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      items: rows,
      totalItems: count,
      totalPages: totalPages
    });

  } catch (error) {
    res.status(500).json({ message: 'სერვერის შეცდომა სიის წამოღებისას', error });
  }
};

export const createInventory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, location } = req.body;

    if (!name || price == undefined || !location) {
      res.status(400).json({ message: 'გთხოვთ შეავსოთ ყველა სავალდებულო ველი (name, price, location)' });
      return;
    }

    const newItem = await Inventory.create({ name, price, location });
    
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: 'სერვერის შეცდომა ნივთის შექმნისას', error });
  }
};


export const deleteInventory = async (req: Request<{ inventoryID: string }>, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.inventoryID, 10)

    if (isNaN(id)) {
      res.status(400).json({ message: 'ნივთის ID უნდა იყოს რიცხვი' });
      return;
    }

    const deletedCount = await Inventory.destroy({
      where: { id }
    });

    if (deletedCount === 0) {
      res.status(404).json({ message: 'ნივთი მოცემული ID-ით ვერ მოიძებნა' });
      return;
    }

    res.status(200).json({ message: 'ნივთი წარმატებით წაიშალა', id });
  } catch (error) {
    res.status(500).json({ message: 'სერვერის შეცდომა ნივთის წაშლისას', error });
  }
};