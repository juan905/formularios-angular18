import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Country } from '../interfaces/country.interface';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

private baseUrl = 'https://restcountries.com/v3.1';
  http = inject(HttpClient);

  private _countries = [
   'Africa',
   'Americas',
   'Asia',
   'Europa',
   'Oceania'
  ];

  get regions(): string[] {
    return [...this._countries];
  }

  getCountriesByRegion( region: string ): Observable<Country[]> {
    if ( !region ) return of([]);

    const url = `${ this.baseUrl }/region/${ region }?fields=name,cca3,borders`;
    return this.http.get<Country[]>( url );
  }

  getCountryByAlphaCode( alphaCode: string ): Observable<Country | null> {
    if ( !alphaCode ) return of(null);
    const url = `${ this.baseUrl }/alpha/${ alphaCode }?fields=name,cca3,borders`;
    return this.http.get<Country>( url );
  } 

  getCountriesByAlphaCodes( borders: string[] ): Observable<Country[]> {
    if ( !borders || borders.length === 0 ) return of([]);
    const codes = borders.join(',');
    const url = `${ this.baseUrl }/alpha?codes=${ codes }&fields=name,cca3,borders`;
    return this.http.get<Country[]>( url );
  }



}
