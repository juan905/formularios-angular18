import { JsonPipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-country-page',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './country-page.component.html',
  styleUrl: './country-page.component.scss'
})
export class CountryPageComponent {

  fb = inject(FormBuilder);
  counntryService = inject(CountryService);

  regions = signal( this.counntryService.regions );
  countriesByRegion = signal<Country[]>([]);
  borders = signal<Country[]>([]);

  myForm = this.fb.group({
    region: ['', Validators.required],
    country: ['', Validators.required],
    border: ['', Validators.required],
  });

  onFormChanged = effect( (onCleanup) => {   
   const regionSubscription = this.onRegionChanged();
    onCleanup(() => regionSubscription?.unsubscribe() );
  });

  onRegionChanged(){
    return this.myForm.get('region')?.valueChanges
      .pipe(
        tap(() => this.myForm.get('country')?.setValue('') ),
        tap(() => this.myForm.get('border')?.setValue('') ),  
        tap(() => {
          this.borders.set([]);
          this.countriesByRegion.set([]);
        }),
        switchMap( region => this.counntryService.getCountriesByRegion( region! ))
      )
    .subscribe( (countries) => {
     this.countriesByRegion.set(countries);
    });
}


}
