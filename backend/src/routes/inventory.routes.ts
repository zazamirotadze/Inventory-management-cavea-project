import { Router } from 'express';
import { getInventories, createInventory, deleteInventory } from '../controllers/inventory.controller';

const router = Router();

router.get('/', getInventories);
router.post('/', createInventory);
router.delete('/:inventoryID', deleteInventory);

export default router;