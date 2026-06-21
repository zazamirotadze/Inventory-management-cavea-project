import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // 👈 აუცილებელია select-ების [(ngModel)]-ისთვის
import { TableComponent } from './table/table.component';
import { PaginationComponent } from './pagination/pagination.component';
import { ItemService } from '@shared/services/item.service';
import { Item } from '@shared/types/item.types.mjs';
import { LOCATIONS_LIST } from '@shared/constants/item.constants'; // 👈 კონსტანტების იმპორტი

@Component({
  selector: 'app-table-page',
  standalone: true, 
  templateUrl: './table-page.component.html',
  styleUrls: ['./table-page.component.css'],
  imports: [TableComponent, PaginationComponent, CommonModule, RouterModule, FormsModule]
})
export class TablePageComponent implements OnInit {
  private itemService = inject(ItemService);

  displayedItems: Item[] = [];
  locations = LOCATIONS_LIST;
  selectedLocation = 'ყველა';
  sortBy = 'name';

  currentPage = 1;
  totalItemsCount = 0;
  totalPages = 0;

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(): void {
    this.displayedItems = this.itemService.getItemsForPage(this.currentPage, this.selectedLocation, this.sortBy);
    this.totalItemsCount = this.itemService.getTotalItemsCount(this.selectedLocation);
    this.totalPages = this.itemService.getTotalPages(this.selectedLocation);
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
    this.itemService.deleteItem(itemId);
    
    const currentTotalPages = this.itemService.getTotalPages(this.selectedLocation);

    if (!currentTotalPages) {
      this.currentPage = 1;
    } else if (this.currentPage > currentTotalPages) {
      this.currentPage = currentTotalPages;
    }
    
    this.loadPage();
  }
}