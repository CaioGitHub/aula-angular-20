import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaTarefasComponent } from './lista-tarefas/lista-tarefas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaTarefasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-list');
}
