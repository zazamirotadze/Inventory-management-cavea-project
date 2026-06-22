import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '@shared/types/item.types.mjs';

const API_URL = 'http://localhost:3000/inventories';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private itemsPerPage = 20;
  private http = inject(HttpClient)

  getItems(page: number, location: string, sortBy: string): Observable<{ items: Item[], totalItems: number, totalPages: number }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', this.itemsPerPage.toString());
      
    if (location && location !== 'all') {
      params = params.set('location', location);
    }

    if (sortBy) {
      params = params.set('sortBy', sortBy);
    }

    return this.http.get<{ items: Item[], totalItems: number, totalPages: number }>(API_URL, { params });
  }

  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }

  addItem(newItemData: Omit<Item, 'id'>): Observable<Item> {
    return this.http.post<Item>(API_URL, newItemData);
  }
}