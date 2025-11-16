import { Component, OnInit} from '@angular/core';
import { UsuarioService } from '../../services/usuario-service';
import { Usuario } from '../../models/usuario';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [],
  templateUrl: './perfil-component.html',
  styleUrl: './perfil-component.css',
})
export class PerfilComponent implements OnInit {
  
  usuario: Usuario;
  constructor(private usuarioService: UsuarioService, private route: ActivatedRoute) {

    this.usuario = new Usuario();
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id:number = Number(params.get('id')||'0'); //El id 0
      if (id>0){
        this.usuarioService.findById(id).subscribe(usuarioBack => this.usuario = usuarioBack);
      }
    })
  }
}