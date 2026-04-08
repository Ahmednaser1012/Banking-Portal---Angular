import { Injectable, signal } from '@angular/core';
import { Customer } from '@models/customer.model';
import { Account } from '@models/account.model';

@Injectable({ providedIn: 'root' })
export class StateService {
  readonly selectedCustomer = signal<Customer | null>(null);
  readonly selectedAccount = signal<Account | null>(null);

  setCustomer(customer: Customer): void {
    this.selectedCustomer.set(customer);
    this.selectedAccount.set(null);
  }

  setAccount(account: Account): void {
    this.selectedAccount.set(account);
  }

  clearAll(): void {
    this.selectedCustomer.set(null);
    this.selectedAccount.set(null);
  }
}
