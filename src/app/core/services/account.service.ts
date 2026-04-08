import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BaseApiService } from '@core/services/base-api.service';
import { Account } from '@models/account.model';
import { environment } from '@env/environment';

@Injectable({ providedIn: 'root' })
export class AccountService extends BaseApiService {
  protected resourceUrl = environment.api.accounts;
  protected idKey = 'id';

  getAllAccounts(): Observable<Account[]> {
    return this.getAll();
  }

  getAccountsByCustomerId(customerId: string): Observable<Account[]> {
    return this.getAll().pipe(
      map(accounts => accounts.filter((a: Account) => a.customerId === customerId))
    );
  }

  getAccountById(id: string): Observable<Account> {
    return this.getById(id);
  }

  updateBalance(accountId: string, newBalance: number): void {
    this.update(accountId, { balance: newBalance });
  }
}
