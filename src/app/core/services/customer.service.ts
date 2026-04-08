import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from '@core/services/base-api.service';
import { Customer } from '@models/customer.model';
import { environment } from '@env/environment';

@Injectable({ providedIn: 'root' })
export class CustomerService extends BaseApiService {
  protected resourceUrl = environment.api.customers;
  protected idKey = 'CIF';

  getAllCustomers(): Observable<Customer[]> {
    return this.getAll();
  }

  getCustomerById(id: string): Observable<Customer> {
    return this.getById(id);
  }
}
