import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { InputNumberModule } from 'primeng/inputnumber';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { TransactionService } from '@core/services/transaction.service';
import { Transaction } from '@models/transaction.model';

@Component({
  selector: 'app-mini-statement',
  standalone: true,
  imports: [FormsModule, DecimalPipe, TableModule, InputNumberModule, SkeletonModule, MessageModule],
  templateUrl: './mini-statement.component.html',
  styleUrl: './mini-statement.component.scss'
})
export class MiniStatementComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private transactionService = inject(TransactionService);

  transactions = signal<Transaction[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  n = 10;

  private accountId = '';

  ngOnInit(): void {
    this.accountId = this.route.snapshot.params['accountId'];
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.transactionService.getMiniStatement(this.accountId, this.n).subscribe({
      next: (data) => {
        this.transactions.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message || 'Failed to load');
        this.loading.set(false);
      }
    });
  }

  goBack(): void {
    const cif = this.route.snapshot.params['id'];
    this.router.navigate(['/customers', cif]);
  }
}
