import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { Title } from '@angular/platform-browser';
import { TableComponent } from './table/table.component';
import { PaginationComponent } from './pagination/pagination.component';
import { ItemService } from '@shared/services/item.service';
import { Item } from '@shared/types/item.types.mjs';
import { LOCATIONS_LIST } from '@shared/constants/item.constants';

@Component({
  selector: 'app-table-page',
  standalone: true, 
  templateUrl: './table-page.component.html',
  imports: [TableComponent, PaginationComponent, CommonModule, RouterModule, FormsModule]
})
export class TablePageComponent implements OnInit {
  private itemService = inject(ItemService);
  private titleService = inject(Title);

  displayedItems: Item[] = [];
  isLoading = true;
  locations = LOCATIONS_LIST;
  selectedLocation = 'all'; 
  sortBy = 'name';        

  currentPage = 1;
  totalItemsCount = 0;
  totalPages = 0;

  ngOnInit(): void {
    this.titleService.setTitle('ინვენტარის ნივთების სია');
    this.loadPage();
  }

  loadPage(): void {
  this.isLoading = true;
  this.itemService.getItems(this.currentPage, this.selectedLocation, this.sortBy)
    .subscribe({
      next: (response) => {
        this.displayedItems = response.items;
        this.totalItemsCount = response.totalItems;
        this.totalPages = response.totalPages;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('შეცდომა ბექენდიდან მონაცემების წამოღებისას:', err);
        this.isLoading = false;
      }
    });
}

  onFilterOrSortChange(): void {
    this.currentPage = 1; 
    this.loadPage();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadPage();
  }

  onItemDelete(itemId: number): void {
    if (confirm('ნამდვილად გსურთ ნივთის წაშლა?')) {
      this.itemService.deleteItem(itemId).subscribe({
        next: () => {
          console.log('✅ ნივთი წარმატებით წაიშალა');
          
          this.loadPage();
        },
        error: (err) => {
          console.error('❌ ნივთის წაშლა ჩაიშალა:', err);
        }
      });
    }
  }
}