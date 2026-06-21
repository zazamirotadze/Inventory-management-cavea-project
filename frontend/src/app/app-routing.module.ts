import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TablePageComponent } from './pages/table-page/table-page.component';
import { AddItemComponent } from './pages/table-page/item/add-item.component';

const routes: Routes = [
  { path: '', component: TablePageComponent},
  { path: 'add-item', component: AddItemComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { 
  
}
