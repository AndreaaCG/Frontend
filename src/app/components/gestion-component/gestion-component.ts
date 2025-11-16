import { Component, OnInit } from '@angular/core';
import { Usuario } from '../../models/usuario';
import { ActivatedRoute } from '@angular/router';
import { GestionService } from '../../services/gestion-service';
import { FormsModule } from '@angular/forms';
import { error } from 'console';
@Component({
  selector: 'app-gestion-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './gestion-component.html',
  styleUrl: './gestion-component.css',
})
export class GestionComponent implements OnInit{


  usuario: Usuario;
  turnoSeleccionado: number = 0;
  tiempoExtraSeleccionado: number = 30;
  fechaHoy: string = new Date().toISOString().slice(0,10)

  constructor(private gestionService: GestionService, private route: ActivatedRoute) {

    this.usuario = new Usuario();
  }

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {
      const id:number = Number(params.get('usuarioId')||'0'); //El id 0
      if (id>0){
        this.gestionService.findById(id).subscribe(usuarioBack => {
          this.usuario = usuarioBack;
          this.turnoSeleccionado = this.usuario.turno.id;
        });
      }
    });

   

  }

  cambioTurno(){

    this.gestionService.cambioTurno(this.usuario.id, this.turnoSeleccionado)
      .subscribe({
        next: (usuarioActualizado) => {
          this.usuario = usuarioActualizado;
          this.turnoSeleccionado = usuarioActualizado.turno.id;
          alert("Se ha cambiado el turno correctamente");
        },
        error: (error) => {
          console.error("Error al cambiar el turno: ", error);
        }
      });

  }

  registroExtra(){

    const tiempo = Number(this.tiempoExtraSeleccionado);

    this.gestionService.registrarHorasExtras(this.usuario.id, this.fechaHoy, tiempo).subscribe({
      next: (jornada) =>{
        alert("Se ha añadido las horas extras");
      },
      error: (error) => {
        console.error("Error al añadir las horas extras: ", error);
      }
    })
  }






}
