import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Transaction, MonthlyInsight, NewTransaction } from '@models/transaction.model';
import { environment } from '@env/environment';

interface TransactionType { code: string; label: string; }

interface MonthGroup {
  yearMonth: string;
  totalDebit: number;
  totalCredit: number;
  topCategory: string;
  cats: { [category: string]: number };
}

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private http = inject(HttpClient);
  private allTransactions$ = new BehaviorSubject<Transaction[]>([]);
  private created: Transaction[] = [];

  constructor() {
    this.created = this.loadFromStorage();
    this.http.get<Transaction[]>(environment.api.transactions).subscribe(transactions => {
      this.allTransactions$.next([...transactions, ...this.created]);
    });
  }

  getTransactionTypes(): Observable<TransactionType[]> {
    return this.http.get<TransactionType[]>(environment.api.transactionTypes);
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(environment.api.transactionCategories);
  }

  getByAccount(accountId: string): Observable<Transaction[]> {
    return this.allTransactions$.pipe(
      map(transactions => transactions
        .filter(transaction => transaction.accountId === accountId)
        .sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime())
      )
    );
  }

  create(newTransaction: NewTransaction): Transaction {
    const transaction: Transaction = { ...newTransaction, id: this.generateId() };
    this.created.push(transaction);
    this.allTransactions$.next([...this.allTransactions$.value, transaction]);
    this.saveToStorage();
    return transaction;
  }

  getMiniStatement(accountId: string, count: number): Observable<Transaction[]> {
    return this.getByAccount(accountId).pipe(map(transactions => transactions.slice(0, count)));
  }

  getMonthlyInsights(accountId: string): Observable<MonthlyInsight[]> {
    return this.getByAccount(accountId).pipe(map(transactions => this.groupByMonth(transactions)));
  }

  private groupByMonth(transactions: Transaction[]): MonthlyInsight[] {
    const months: { [key: string]: MonthGroup } = {};

    for (const transaction of transactions) {
      const month = transaction.date.substring(0, 7);

      if (!months[month]) {
        months[month] = { yearMonth: month, totalDebit: 0, totalCredit: 0, topCategory: '-', cats: {} };
      }

      if (transaction.type === 'Debit') {
        months[month].totalDebit += transaction.amount;
        months[month].cats[transaction.category] = (months[month].cats[transaction.category] ?? 0) + transaction.amount;
      } else {
        months[month].totalCredit += transaction.amount;
      }
    }

    return Object.values(months)
      .sort((first, second) => {
        if (first.yearMonth < second.yearMonth) return -1;
        if (first.yearMonth > second.yearMonth) return 1;
        return 0;
      })
      .map(month => {
        month.topCategory = Object.keys(month.cats).sort((a, b) => month.cats[b] - month.cats[a])[0] ?? '-';
        return { yearMonth: month.yearMonth, totalDebit: month.totalDebit, totalCredit: month.totalCredit, topCategory: month.topCategory };
      });
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substring(2, 9);
  }

  private loadFromStorage(): Transaction[] {
    try {
      return JSON.parse(localStorage.getItem('bp_transactions') ?? '[]');
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem('bp_transactions', JSON.stringify(this.created));
  }
}
