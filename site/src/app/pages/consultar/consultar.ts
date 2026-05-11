import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { Cliente } from '../../core/types/types';
import { ClientesService } from '../../core/services/clientes';

@Component({
  selector: 'app-consultar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './consultar.html',
  styleUrl: './consultar.css'
})
export class Consultar implements OnInit {
  listaClientes: Cliente[] = [];

  constructor(private service: ClientesService) {}

  ngOnInit(): void {
    this.service.listar().subscribe((dados) => {
      this.listaClientes = dados;
    });
  }
}