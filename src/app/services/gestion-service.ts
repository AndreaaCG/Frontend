import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';
import { catchError, Observable, throwError } from 'rxjs';
import { RegistroJornada } from '../models/registro-jornada';

@Injectable({
  providedIn: 'root',
})
export class GestionService {

  private endPointUsuario: string = 'http://localhost:8080/usuarios';
  private endPointJornada: string = 'http://localhost:8080/jornada';

  constructor(private http: HttpClient){
    
  }

  findById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.endPointUsuario}/${id}`);
  }

  gestionTurno(usuarioId: number, turnoId:number): Observable<Usuario>{
    return this.http.put<Usuario>(`${this.endPointUsuario}/${usuarioId}/gestion-turno/${turnoId}`,{});
  }

  cambioTurno(usuarioId: number, turnoId: number): Observable<Usuario>{

    return this.http.put<Usuario>(`${this.endPointUsuario}/${usuarioId}/gestion-turno/${turnoId}`,{}).pipe(
      catchError(error => {
        console.error('Error al completar la tarea:', error);
        return throwError(() => error);
      })
    );

  }

  registrarHorasExtras(usuarioId: number, fecha: string, tiempoExtra: number): Observable<RegistroJornada>{

    return this.http.post<RegistroJornada>(`${this.endPointJornada}/usuarios/${usuarioId}/hora-extra?fecha=${fecha}&tiempoExtra=${tiempoExtra}`,{}).pipe(
      catchError(error => {
        console.error('Error al completar la tarea:', error);
        return throwError(() => error);
      })
    );


  }



  
}
