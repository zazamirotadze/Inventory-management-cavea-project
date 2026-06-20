import { Component } from '@angular/core';
import { TableComponent } from './table/table.component';

@Component({
  selector: 'app-table-page',
  standalone: true, 
  templateUrl: './table-page.component.html',
  styleUrls: ['./table-page.component.css'],
  imports: [TableComponent],  
})
export class TablePageComponent {

}
