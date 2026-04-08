import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function maxDecimalPlacesValidator(places: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const hasMoreDecimals = String(control.value).split('.')[1]?.length > places;
    return hasMoreDecimals ? { maxDecimalPlaces: { places } } : null;
  };
}

export function insufficientFundsValidator(getBalance: () => number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const type = control.get('type')?.value;
    const amount = control.get('amount')?.value;

    if (type === 'Debit' && amount > getBalance()) {
      return { insufficientFunds: { balance: getBalance(), amount } };
    }

    return null;
  };
}
