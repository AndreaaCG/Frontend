import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  
  private urlUsuario: string = 'http://localhost:8080/usuarios';
  
  constructor(private http: HttpClient) {

  }

  findById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.urlUsuario}/${id}`);
  }
}