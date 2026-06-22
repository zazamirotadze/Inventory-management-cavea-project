import { Inventory } from "../models/inventory.model";
import { sequelize } from "../config/database";

const seedDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('⏳ სატესტო მონაცემების გენერაცია დაიწყო...');

    const locations = [
      'მთავარი ოფისი',
      'კავეა გალერია',
      'კავეა თბილისი მოლი',
      'კავეა ისთ ფოინთი',
      'კავეა სითი მოლი'
    ];

    const totalRecords = 300000;
    const batchSize = 10000;
    
    await Inventory.destroy({ truncate: true, cascade: true });

    for (let i = 0; i < totalRecords; i += batchSize) {
      const chunk = [];
      
      for (let j = 0; j < batchSize; j++) {
        const currentId = i + j + 1;
        chunk.push({
          name: `ნივთი ${currentId}`,
          price: Math.floor(Math.random() * 1000) + 10, 
          location: locations[Math.floor(Math.random() * locations.length)]
        });
      }

      await Inventory.bulkCreate(chunk);
      console.log(`✅ ჩაიწერა ${i + batchSize} / ${totalRecords}`);
    }

    console.log('🎉 300,000 სატესტო ჩანაწერი წარმატებით ჩაიწერა ბაზაში!');
    process.exit(0); 
  } catch (error) {
    console.error('❌ შეცდომა მონაცემების ჩაყრისას:', error);
    process.exit(1); 
  }
};

seedDatabase();