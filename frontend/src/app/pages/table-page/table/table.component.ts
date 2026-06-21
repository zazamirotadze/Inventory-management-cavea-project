import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from '@shared/types/item.types.mjs';
import { ItemComponent } from '../item/item.component';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [ItemComponent, CommonModule],  
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent {
  @Input() items: Item[] = [];
  @Output() delete = new EventEmitter<number>();

  onItemDelete(itemId: number): void {
    this.delete.emit(itemId);
  }
}