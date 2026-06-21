import { Injectable } from '@angular/core';
import { Item } from '@shared/types/item.types.mjs';
import { LOCATIONS_LIST } from '@shared/constants/item.constants';

@Injectable({
  providedIn: 'root' 
})
export class ItemService {
  private allItems: Item[] = [];
  private itemsPerPage = 20;

  constructor() {
    this.generateMockData();
  }

  private generateMockData(): void {
    const locations = ['თბილისი', 'ბათუმი', 'ქუთაისი', 'რუსთავი', 'ზუგდიდი', 'გორი'];
    const names = ['ლეპტოპი Lenovo', 'მაუსი Logitech', 'კლავიატურა Razer', 'მონიტორი Dell', 'ყურსასმენი Sony'];
    
    for (let i = 1; i <= 1025; i++) {
      this.allItems.push({
        id: i,
        name: `${names[i % names.length]} #${i}`,
        location: locations[i % locations.length],
        price: Math.floor(Math.random() * 2000) + 100
      });
    }
  }

  getTotalItemsCount(location: string): number {
    return this.allItems.length;
  }

  getTotalPages(location: string): number {
    return Math.ceil(this.allItems.length / this.itemsPerPage);
  }

  getItemsForPage(page: number, location: string, sortBy: string): Item[] {
    if (!page) {
        return [];
    }

    const startIndex = (page - 1) * this.itemsPerPage;
    return this.allItems.slice(startIndex, startIndex + this.itemsPerPage);
  }

  private getFilteredAndSortedItems(location: string, sortBy: string): Item[] {
    let result = [...this.allItems];

    return result;
  }

  deleteItem(id: number): void {
    this.allItems = this.allItems.filter(item => item.id !== id);
  }

  addItem(newItemData: Omit<Item, 'id'>): void {
    const maxId = this.allItems.length > 0 
      ? Math.max(...this.allItems.map(item => item.id)) 
      : 0;

    const itemToAdd: Item = {
      id: maxId + 1,
      name: newItemData.name,
      location: newItemData.location,
      price: newItemData.price
    };

    this.allItems.unshift(itemToAdd);
  }
}