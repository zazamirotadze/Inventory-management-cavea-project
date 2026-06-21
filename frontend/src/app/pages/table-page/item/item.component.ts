import { Component, ElementRef, inject, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item, ItemMode } from '@shared/types/item.types.mjs';

@Component({
  selector: '[app-item]',
  standalone: true,
  templateUrl: './item.component.html',
  imports: [CommonModule],  
})
export class ItemComponent implements OnInit {
  @Input() item!: Item;
  @Output() delete = new EventEmitter<number>();
  
  mode!: ItemMode; 

  private el = inject(ElementRef);

  ngOnInit() {
    const hasAttribute = this.el.nativeElement.hasAttribute('app-item');

    if (hasAttribute) {
      this.mode = 'tr';
    } else {
      this.mode = 'card';
    }
  }

  onDelete(): void {
    this.delete.emit(this.item.id);
  }
}