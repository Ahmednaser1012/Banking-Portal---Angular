import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '@core/services/customer.service';
import { AccountService } from '@core/services/account.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private customerService = inject(CustomerService);
  private accountService = inject(AccountService);
  private router = inject(Router);

  totalCustomers = signal(0);
  totalAccounts = signal(0);

  ngOnInit(): void {
    this.customerService.getAllCustomers().subscribe(customers => {
      this.totalCustomers.set(customers.length);
    });

    this.accountService.getAllAccounts().subscribe(accounts => {
      this.totalAccounts.set(accounts.length);
    });
  }

  goToCustomers(): void {
    this.router.navigate(['/customers']);
  }
}
