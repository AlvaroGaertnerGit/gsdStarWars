import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, shareReplay, map } from 'rxjs';
import { Person } from '../models/person.interface';

@Injectable({
  providedIn: 'root'
})
export class SwapiService {

  private readonly http = inject(HttpClient);

  private readonly api =
    'https://akabab.github.io/starwars-api/api/all.json';

  /**
   * Se descarga una única vez y queda cacheado.
   */
  private readonly people$ = this.http.get<Person[]>(this.api).pipe(
    shareReplay(1)
  );

  getPeople(): Observable<Person[]> {
    return this.people$;
  }

  getPerson(id: number): Observable<Person | undefined> {

    return this.people$.pipe(
      map(people => people.find(person => person.id === id))
    );

  }

}