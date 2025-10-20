import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarefa } from '../models/Tarefa';

@Component({
  selector: 'app-tarefa',
  standalone: true,
  imports: [],
  templateUrl: './tarefa.html',
  styleUrl: './tarefa.css'
})
export class TarefaComponent {
  @Input({ required: true }) tarefa!: Tarefa;
  @Output() remover = new EventEmitter<number>();
  @Output() alternar = new EventEmitter<number>();

  alternarConclusao() {
    this.alternar.emit(this.tarefa.id);
  }

  removerTarefa() {
    this.remover.emit(this.tarefa.id);
  }
}
