import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { map, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { EventService } from '../services/event';

export function uniqueTitleValidator(eventService: EventService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const title = control.value?.trim();
    if (!title) return of(null);

    return eventService.checkTitleExists(title).pipe(
      delay(400),
      map(exists => (exists ? { titleTaken: true } : null))
    );
  };
}