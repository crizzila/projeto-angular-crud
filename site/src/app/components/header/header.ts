import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true, // Isso resolve o erro NG2012
  imports: [RouterModule],
  templateUrl: './header.html', // Isso resolve o erro NG2008
  styleUrl: './header.css'      // Ajustado para o nome curto
})
export class HeaderComponent { }
