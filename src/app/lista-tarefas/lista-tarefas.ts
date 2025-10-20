import { Component, computed, signal } from '@angular/core';
import { Tarefa } from '../models/Tarefa';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TarefaComponent } from '../tarefa/tarefa';


@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, FormsModule, TarefaComponent],
  templateUrl: './lista-tarefas.html',
  styleUrls: ['./lista-tarefas.css']
})
export class ListaTarefasComponent {

  tarefas = signal<Tarefa[]>([]);
  novaTarefa = signal('');
  pendentes = computed(() => this.tarefas().filter(t => !t.concluida).length);

  adicionarTarefa() {
    const titulo = this.novaTarefa().trim();
    if (!titulo) return;

    const nova: Tarefa = {
      id: Date.now(),
      titulo,
      concluida: false
    };

    this.tarefas.update(lista => [...lista, nova]);
    this.novaTarefa.set('');
  }

  removerTarefa(id: number) {
    this.tarefas.update(lista => lista.filter(t => t.id !== id));
  }

  alternarConclusao(id: number) {
    this.tarefas.update(lista =>
      lista.map(t =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }
}
