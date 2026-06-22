import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './config/database';
import inventoryRoutes from './routes/inventory.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); 
app.use(express.json()); 

app.use('/inventories', inventoryRoutes);

const startServer = async () => {
  try {
    await sequelize.sync(); 
    console.log('📦 მონაცემთა ბაზა წარმატებით დაუკავშირდა და სინქრონიზირდა.');

    app.listen(PORT, () => {
      console.log(`🚀 სერვერი მუშაობს პორტზე: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ სერვერის გაშვების შეცდომა:', error);
  }
};

startServer();