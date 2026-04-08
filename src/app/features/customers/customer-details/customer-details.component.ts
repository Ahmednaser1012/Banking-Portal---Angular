import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TableModule } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { CustomerService } from '@core/services/customer.service';
import { AccountService } from '@core/services/account.service';
import { StateService } from '@core/services/state.service';
import { Customer } from '@models/customer.model';
import { Account } from '@models/account.model';
import { CurrencyFormatPipe } from '@shared/pipes/currency-format.pipe';

@Component({
  selector: 'app-customer-details',
  standalone: true,
  imports: [TableModule, SkeletonModule, MessageModule, TagModule, CardModule, MenuModule, CurrencyFormatPipe],
  templateUrl: './customer-details.component.html',
  styleUrl: './customer-details.component.scss'
})
export class CustomerDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private customerService = inject(CustomerService);
  private accountService = inject(AccountService);
  private stateService = inject(StateService);

  customer = signal<Customer | null>(null);
  accounts = signal<Account[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  accountMenuItems: MenuItem[] = [];
  private selectedAccount: Account | null = null;

  ngOnInit(): void {
    const cif = this.route.snapshot.params['id'];

    this.customerService.getCustomerById(cif).subscribe({
      next: (data) => this.customer.set(data),
      error: (err) => this.error.set(err?.message || 'Failed to load customer')
    });

    this.accountService.getAccountsByCustomerId(cif).subscribe({
      next: (data) => {
        this.accounts.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message || 'Failed to load accounts');
        this.loading.set(false);
      }
    });
  }

  setSelected(account: Account): void {
    this.selectedAccount = account;
    this.stateService.setAccount(account);
    const cif = this.route.snapshot.params['id'];

    this.accountMenuItems = [
      {
        label: 'Transactions',
        icon: 'pi pi-list',
        command: () => this.router.navigate(['/customers', cif, 'accounts', account.id, 'transactions'])
      },
      {
        label: 'Mini Statement',
        icon: 'pi pi-file',
        command: () => this.router.navigate(['/customers', cif, 'accounts', account.id, 'mini-statement'])
      },
      {
        label: 'Monthly Insights',
        icon: 'pi pi-chart-bar',
        command: () => this.router.navigate(['/customers', cif, 'accounts', account.id, 'insights'])
      }
    ];
  }

  goBack(): void {
    this.router.navigate(['/customers']);
  }

  getStatusSeverity(status: string): 'success' | 'warn' | 'danger' | 'info' {
    const statusLower = status?.toLowerCase();
    if (statusLower === 'active') return 'success';
    if (statusLower === 'inactive') return 'warn';
    if (statusLower === 'closed') return 'danger';
    return 'info';
  }
}
