import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { TransactionService } from '@core/services/transaction.service';
import { AccountService } from '@core/services/account.service';
import { Transaction } from '@models/transaction.model';
import { Account } from '@models/account.model';
import { CreateTransactionComponent } from './create-transaction/create-transaction.component';

interface TransactionType { code: string; label: string; }

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [ReactiveFormsModule, DecimalPipe, TableModule, DatePickerModule, SelectModule, SkeletonModule, MessageModule, CreateTransactionComponent],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss'
})
export class TransactionsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private transactionService = inject(TransactionService);
  private accountService = inject(AccountService);

  account = signal<Account | null>(null);
  transactions = signal<Transaction[]>([]);
  filtered = signal<Transaction[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  showCreateDialog = signal(false);

  transactionTypes = signal<TransactionType[]>([]);
  categories = signal<string[]>([]);

  filterForm = new FormGroup({
    dateRange: new FormControl<Date[] | null>(null),
    type: new FormControl<string | null>(null),
    category: new FormControl<string | null>(null)
  });

  ngOnInit(): void {
    const accountId = this.route.snapshot.params['accountId'];

    this.transactionService.getTransactionTypes().subscribe(types => this.transactionTypes.set(types));
    this.transactionService.getCategories().subscribe(categories => this.categories.set(categories));

    this.accountService.getById(accountId).subscribe(account => this.account.set(account));

    this.transactionService.getByAccount(accountId).subscribe({
      next: (transactions) => {
        this.transactions.set(transactions);
        this.applyFilters();
        this.loading.set(false);
      },
      error: (error) => {
        this.error.set(error?.message || 'Failed to load transactions');
        this.loading.set(false);
      }
    });

    this.filterForm.valueChanges.subscribe(() => this.applyFilters());
  }

  goBack(): void {
    const cif = this.route.snapshot.params['id'];
    this.router.navigate(['/customers', cif]);
  }

  applyFilters(): void {
    const { dateRange, type, category } = this.filterForm.value;
    let result = this.transactions();

    if (dateRange?.[0] && dateRange?.[1]) {
      const start = new Date(dateRange[0]);
      const end = new Date(dateRange[1]);
      result = result.filter((transaction: Transaction) => {
        const date = new Date(transaction.date);
        return date >= start && date <= end;
      });
    }

    if (type) result = result.filter((transaction: Transaction) => transaction.type === type);
    if (category) result = result.filter((transaction: Transaction) => transaction.category === category);

    this.filtered.set(result);
  }

  resetFilters(): void {
    this.filterForm.reset();
    this.filtered.set(this.transactions());
  }
}
