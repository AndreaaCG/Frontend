import { NivelFisico } from './nivel-fisico';
import { Tarea } from './tarea';
import { Turno } from './turno';
import { Maquina } from './maquina';
import { UsuarioTarea } from './usuarioTarea';

export class Usuario {
  id: number = 0;
  nombre!: string;
  apellido1!: string;
  apellido2!: string;
  email!: string;
  edad: number = 0 ;
  nivelFisico!: NivelFisico;
  usuarioTareas: UsuarioTarea[] = [];
  turno!: Turno ;
  maquinas: Maquina[] = [];
}
