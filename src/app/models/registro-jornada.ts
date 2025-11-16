import { Usuario } from './usuario';
import { Turno } from './turno';

export class RegistroJornada {
  id: number = 0;
  usuario!: Usuario;
  turno!: Turno;
  fecha!: string;      
  horaExtra!: boolean;
  tiempo: number = 0;
}