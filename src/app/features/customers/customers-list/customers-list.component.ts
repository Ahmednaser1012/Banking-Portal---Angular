import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TableModule } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { CustomerService } from '@core/services/customer.service';
import { StateService } from '@core/services/state.service';
import { Customer } from '@models/customer.model';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [TableModule, SkeletonModule, MessageModule],
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.scss'
})
export class CustomersListComponent implements OnInit {
  private customerService = inject(CustomerService);
  private stateService = inject(StateService);
  private router = inject(Router);

  customers = signal<Customer[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.stateService.clearAll();
    this.customerService.getAllCustomers().subscribe({
      next: (data) => {
        this.customers.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message || 'Failed to load customers');
        this.loading.set(false);
      }
    });
  }

  goToDetails(customer: Customer): void {
    this.stateService.setCustomer(customer);
    this.router.navigate(['/customers', customer.CIF]);
  }
}
