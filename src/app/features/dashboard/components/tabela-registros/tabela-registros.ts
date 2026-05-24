import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Registro } from '../../../../core/models/registro.model';
@Component({
  selector: 'app-tabela-registros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabela-registros.html',
  styleUrl: './tabela-registros.css'
})
export class TabelaRegistros {
  // Recebe a lista completa de registros do Dashboard (Pai)
  @Input() registros: Registro[] = [];
  
  // Avisa o Dashboard (Pai) qual ID o usuário quer deletar
  @Output() excluir = new EventEmitter<string>();

  removerRegistro(id: string): void {
    // Emite o ID do registro selecionado para fora do componente
    this.excluir.emit(id);
  }
}