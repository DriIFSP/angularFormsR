import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CadastroReativo } from './cadastro-reativo/cadastro-reativo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CadastroReativo],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angularFormsR');
}
