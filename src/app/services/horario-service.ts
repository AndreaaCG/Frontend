import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { UsuarioTarea } from '../models/usuarioTarea';

@Injectable({
  providedIn: 'root',
})
export class HorarioService {

  private urlUsuario: string = 'http://localhost:8080/usuarios';
  private urlTarea: string = 'http://localhost:8080/tareas';
  constructor(private http: HttpClient) {

  }

  findTareas(id: number): Observable<UsuarioTarea[]> {
    return this.http.get<UsuarioTarea[]>(`${this.urlUsuario}/${id}/tareas`).pipe(
      catchError(error => {
        console.error('Error al obtener tareas:', error);
        return throwError(() => error);
      })
    );
  }

  completado(usuarioId: number, tareaId: number): Observable<void>{

    return this.http.put<void>(`${this.urlTarea}/completado/${usuarioId}/${tareaId}`,{}).pipe(
      catchError(error => {
        console.error('Error al completar la tarea:', error);
        return throwError(() => error);
      })
    );

  }
  
}
