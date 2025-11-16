import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Maquina } from '../models/maquina';

@Injectable({
  providedIn: 'root',
})
export class MaquinasService {


  private urlMaquinas: string = 'http://localhost:8080/maquinas';
  constructor(private http: HttpClient) {

  }

  findMaquina(id: number): Observable<Maquina[]>{
    return this.http.get<Maquina[]>(`${this.urlMaquinas}/usuario/${id}`).pipe(
      catchError(error => {
          console.error('Error al obtener maquinas:', error);
          return throwError(() => error);
      })
    );
  }
  
  
}
