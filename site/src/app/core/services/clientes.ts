import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from '../types/types';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private readonly API = 'http://localhost:3000/clientes';

  constructor(private http: HttpClient) { }

  // 1. Listar todos (Você já tem)
  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.API);
  }

  // 2. Buscar apenas UM cliente pelo ID (Faltava este!)
  buscarPorId(id: string | number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.API}/${id}`);
  }

  // 3. Cadastrar (Você já tem)
  cadastrar(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.API, cliente);
  }

  // 4. Excluir (Faltava este!)
  excluir(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }

  // 5. Atualizar (Para o futuro Alterar)
  atualizar(cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.API}/${cliente.id}`, cliente);
  }
}