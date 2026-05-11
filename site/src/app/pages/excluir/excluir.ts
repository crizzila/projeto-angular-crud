import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClientesService } from '../../core/services/clientes';
import { Cliente } from '../../core/types/types';

@Component({
  selector: 'app-excluir',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './excluir.html',
  styleUrl: './excluir.css'
})
export class Excluir implements OnInit {
  cliente?: Cliente;

  constructor(
    private route: ActivatedRoute,
    private service: ClientesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.service.buscarPorId(id).subscribe({
          next: (dados) => {
            this.cliente = dados;
          },
          error: (err) => {
            console.error('Erro ao carregar:', err);
            alert('Não foi possível carregar os dados do cliente.');
            this.router.navigate(['/consultar']);
          }
        });
      }
    });
  }

  confirmar(): void {
    if (this.cliente && this.cliente.id) {
      this.service.excluir(this.cliente.id).subscribe(() => {
        alert('Cliente excluído!');
        this.router.navigate(['/consultar']);
      });
    }
  }
}