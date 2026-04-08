import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { TransactionService } from '@core/services/transaction.service';
import { MonthlyInsight } from '@models/transaction.model';

@Component({
  selector: 'app-monthly-insights',
  standalone: true,
  imports: [DecimalPipe, TableModule, SkeletonModule, MessageModule],
  templateUrl: './monthly-insights.component.html',
  styleUrl: './monthly-insights.component.scss'
})
export class MonthlyInsightsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private transactionService = inject(TransactionService);

  insights = signal<MonthlyInsight[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const accountId = this.route.snapshot.params['accountId'];
    this.transactionService.getMonthlyInsights(accountId).subscribe({
      next: (data) => {
        this.insights.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message || 'Failed to load insights');
        this.loading.set(false);
      }
    });
  }

  goBack(): void {
    const cif = this.route.snapshot.params['id'];
    this.router.navigate(['/customers', cif]);
  }
}
