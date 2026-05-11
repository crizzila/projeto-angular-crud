import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // Adicionado RouterModule para o botão cancelar
import { ClientesService } from '../../core/services/clientes';
import { Cliente } from '../../core/types/types';

@Component({
  selector: 'app-cadastrar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css'
})
export class Cadastrar {
  novoCliente: Cliente = {
    nome: '',
    email: '',
    telefone: ''
  };

  constructor(private service: ClientesService, private router: Router) {}

  salvar(): void {
    this.service.cadastrar(this.novoCliente).subscribe({
      next: () => {
        alert('Cliente cadastrado com sucesso!');
        this.router.navigate(['/consultar']);
      },
      error: (err) => {
        console.error('Erro ao cadastrar:', err);
        alert('Erro ao salvar o cliente. O servidor está ligado?');
      }
    });
  }
} 