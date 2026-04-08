import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function notFutureDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const isInFuture = new Date(control.value) > new Date();
    return isInFuture ? { futureDate: true } : null;
  };
}
