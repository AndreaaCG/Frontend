import { NivelFisico } from './nivel-fisico';
import { Tarea } from './tarea';

export class Maquina {
  id: number = 0;
  nombre!: string;
  descripcion!: string;
  nivelFisico!: NivelFisico;
  tarea!: Tarea;
}
