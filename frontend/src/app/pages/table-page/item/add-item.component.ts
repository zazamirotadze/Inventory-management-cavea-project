import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ItemService } from '@shared/services/item.service';
import { LOCATIONS_LIST } from '@shared/constants/item.constants';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-item.component.html'
})
export class AddItemComponent {
  private fb = inject(FormBuilder);
  private itemService = inject(ItemService);
  private router = inject(Router);
  private titleService = inject(Title);

  protected locations = LOCATIONS_LIST;

  ngOnInit(): void {
    this.titleService.setTitle('ინვენტარის დამატება');
  }

  itemForm = this.fb.group({
    name: ['', [Validators.required]],
    location: ['', [Validators.required]],
    price: [null, [Validators.required, Validators.min(0)]]
  });

  onSubmit(): void {
  if (this.itemForm.invalid) {
    this.itemForm.markAllAsTouched();
    return;
  }

  const formValue = this.itemForm.value;
  
  this.itemService.addItem({
    name: formValue.name!,
    location: formValue.location!,
    price: Number(formValue.price)
  }).subscribe({
    next: (response) => {
      console.log('ნივთი წარმატებით დაემატა:', response);
      this.router.navigate(['/']); 
    },
      error: (err) => {
        console.error('შეცდომა ნივთის დამატებისას:', err);
        alert('მონაცემების შენახვა ვერ მოხერხდა. შეამოწმეთ კონსოლი.');
      }
    });
  }
}