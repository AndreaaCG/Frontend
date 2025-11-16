import { Tarea } from "./tarea";

export interface UsuarioTareaId {
  usuarioId: number;
  tareaId: number;
}

export class UsuarioTarea {
  id!: UsuarioTareaId;
  tarea?: Tarea;
  completado!: boolean;
}