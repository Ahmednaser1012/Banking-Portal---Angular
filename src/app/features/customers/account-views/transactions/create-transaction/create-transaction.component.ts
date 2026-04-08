import { Component, OnInit, Output, EventEmitter, Input, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { TransactionService } from '@core/services/transaction.service';
import { AccountService } from '@core/services/account.service';
import { maxDecimalPlacesValidator } from '@core/validators/amount.validators';
import { notFutureDateValidator } from '@core/validators/date.validators';
import { insufficientFundsValidator } from '@core/validators/amount.validators';
import { signal } from '@angular/core';

interface TransactionType {
  code: string;
  label: string;
}

@Component({
  selector: 'app-create-transaction',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    DialogModule,
    InputNumberModule,
    DatePickerModule,
    SelectModule,
    InputTextModule,
    ButtonModule,
    MessageModule
  ],
  templateUrl: './create-transaction.component.html',
  styleUrl: './create-transaction.component.scss'
})
export class CreateTransactionComponent implements OnInit {
  @Input() visible = false;
  @Input() currentBalance = 0;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() success = new EventEmitter<void>();

  private transactionService = inject(TransactionService);
  private accountService = inject(AccountService);
  private activatedRoute = inject(ActivatedRoute);

  transactionTypes = signal<TransactionType[]>([]);
  categories = signal<string[]>([]);

  transactionForm: FormGroup;
  private accountId = '';

  constructor() {
    this.transactionForm = new FormGroup(
      {
        type: new FormControl<'Debit' | 'Credit' | null>(null, Validators.required),
        amount: new FormControl<number | null>(null, [
          Validators.required,
          Validators.min(0.01),
          maxDecimalPlacesValidator(2),
          Validators.max(100_000)
        ]),
        date: new FormControl<string | null>(null, [
          Validators.required,
          notFutureDateValidator()
        ]),
        merchant: new FormControl('', [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50)
        ]),
        category: new FormControl('', Validators.required)
      },
      { validators: insufficientFundsValidator(() => this.currentBalance) }
    );
  }

  ngOnInit(): void {
    this.transactionService.getTransactionTypes().subscribe(types => this.transactionTypes.set(types));
    this.transactionService.getCategories().subscribe(categories => this.categories.set(categories));
    this.activatedRoute.params.subscribe((params: any) => {
      this.accountId = params['accountId'] || '';
    });
  }

  onSubmit(): void {
    if (this.transactionForm.invalid) {
      return;
    }

    const formValue = this.transactionForm.value;
    
    // Format date to YYYY-MM-DD
    let dateString = '';
    if (formValue.date instanceof Date) {
      dateString = formValue.date.toISOString().split('T')[0];
    } else if (typeof formValue.date === 'string') {
       const dateObj = new Date(formValue.date);
      dateString = dateObj.toISOString().split('T')[0];
    }

    const transaction = {
      accountId: this.accountId,
      type: formValue.type,
      amount: formValue.amount,
      date: dateString,
      merchant: formValue.merchant,
      category: formValue.category
    };

    // Create transaction
    this.transactionService.create(transaction);

    // Update balance
    const newBalance =
      formValue.type === 'Debit'
        ? this.currentBalance - formValue.amount
        : this.currentBalance + formValue.amount;

    this.accountService.updateBalance(this.accountId, newBalance);

     this.success.emit();
    this.closeDialog();
  }

  closeDialog(): void {
    this.visibleChange.emit(false);
    this.transactionForm.reset();
  }

  get typeError(): string {
    const control = this.transactionForm.get('type');
    if (!control?.errors || !control.touched) return '';
    return control.errors['required'] ? 'Transaction type is required' : '';
  }

  get amountError(): string {
    const control = this.transactionForm.get('amount');
    if (!control?.errors || !control.touched) return '';
    const errors = control.errors;
    if (errors['required']) return 'Amount is required';
    if (errors['min']) return 'Amount must be greater than 0';
    if (errors['max']) return 'Amount cannot exceed 100,000';
    if (errors['maxDecimalPlaces']) return 'Max 2 decimal places';
    return '';
  }

  get dateError(): string {
    const control = this.transactionForm.get('date');
    if (!control?.errors || !control.touched) return '';
    const errors = control.errors;
    if (errors['required']) return 'Date is required';
    if (errors['futureDate']) return 'Date cannot be in the future';
    return '';
  }

  get merchantError(): string {
    const control = this.transactionForm.get('merchant');
    if (!control?.errors || !control.touched) return '';
    const errors = control.errors;
    if (errors['required']) return 'Merchant is required';
    if (errors['minlength']) return 'Minimum 3 characters';
    if (errors['maxlength']) return 'Maximum 50 characters';
    return '';
  }

  get categoryError(): string {
    const control = this.transactionForm.get('category');
    if (!control?.errors || !control.touched) return '';
    return control.errors['required'] ? 'Category is required' : '';
  }

  get formError(): string {
    const formErrors = this.transactionForm.errors;
    if (formErrors?.['insufficientFunds']) {
      return `Insufficient funds. Balance: ${formErrors['insufficientFunds'].balance}, Amount: ${formErrors['insufficientFunds'].amount}`;
    }
    return '';
  }
}
