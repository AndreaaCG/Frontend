import { Component, OnInit } from '@angular/core';
import { Tarea } from '../../models/tarea';
import { HorarioService } from '../../services/horario-service';
import { ActivatedRoute } from '@angular/router';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario-service';
import { UsuarioTarea } from '../../models/usuarioTarea';
import { MaquinasService } from '../../services/maquinas-service';
import { Maquina } from '../../models/maquina';

@Component({
  selector: 'app-horario',
  standalone: true,
  imports: [],
  templateUrl: './horario-component.html',
  styleUrl: './horario-component.css',
})
export class HorarioComponent implements OnInit{

  usuarioTarea: UsuarioTarea[];
  usuarioMaquinas: Maquina[];
  usuario: Usuario;
  tareaActual: UsuarioTarea | null = null;
  maquinaTarea?: Maquina;

  constructor(private usuarioService: UsuarioService, 
              private horarioService: HorarioService,
              private maquinaService: MaquinasService,
              private route: ActivatedRoute){
    this.usuarioTarea = [];
    this.usuario = new Usuario();
    this.usuarioMaquinas = [];
    this.maquinaTarea = new Maquina();
  }

ngOnInit(): void {
    
    this.route.paramMap.subscribe(params => {

      const id:number = Number(params.get('id')||'0'); //El id 0

      if (id>0){
        this.horarioService.findTareas(id).subscribe(tareasBack => {
          this.usuarioTarea = tareasBack;
          this.tareaActual = tareasBack.find (t => !t.completado) || null;
          this.cargarMaquina(id)
        });


        this.usuarioService.findById(id).subscribe(usuarioBack => 
          this.usuario = usuarioBack
        );

      }

    })

  }

  cargarMaquina(id: number){
    this.maquinaService.findMaquina(id).subscribe(maquinasBack => this.usuarioMaquinas = maquinasBack);

    this.maquinaTarea = this.usuarioMaquinas.find(maquina =>
      maquina.tarea.id === this.tareaActual?.tarea?.id
    );

  }

  completarTarea(){
    

    this.horarioService
      .completado(this.usuario.id, this.tareaActual!.tarea!.id)
      .subscribe(() => {

        this.horarioService.findTareas(this.usuario.id).subscribe(tareasBack => {
          this.usuarioTarea = tareasBack;
          this.tareaActual = tareasBack.find(t => !t.completado) || null;

          this.cargarMaquina(this.usuario.id);
        });
      });

  }

}
