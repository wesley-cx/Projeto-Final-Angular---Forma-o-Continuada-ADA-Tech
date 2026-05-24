import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RegistroService } from '../../core/services/registro.service';
import { Registro } from '../../core/models/registro.model';
import { CardResumo } from './components/card-resumo/card-resumo';
import { FormularioRegistro } from './components/formulario-registro/formulario-registro';
import { TabelaRegistros } from './components/tabela-registros/tabela-registros';
import { PainelMetas } from './components/painel-metas/painel-metas';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    CardResumo, 
    FormularioRegistro, 
    TabelaRegistros, 
    PainelMetas
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  registros: Registro[] = [];
  totalEntradas: number = 0;
  totalSaidas: number = 0;
  saldoAtual: number = 0;
  
  // Filtro de categoria
  categoriaFiltro: string = 'Todas';

  constructor(private registroService: RegistroService) {}

  ngOnInit(): void {
    this.registroService.registros$.subscribe((dados) => {
      this.registros = dados;
      this.calcularTotais();
    });
  }

  private calcularTotais(): void {
    this.totalEntradas = this.registros
      .filter(reg => reg.tipo === 'Entrada')
      .reduce((acc, reg) => acc + reg.valor, 0);

    this.totalSaidas = this.registros
      .filter(reg => reg.tipo === 'Saida')
      .reduce((acc, reg) => acc + reg.valor, 0);

    this.saldoAtual = this.totalEntradas - this.totalSaidas;
  }

  // Lógica do filtro
  get registrosFiltrados(): Registro[] {
    if (this.categoriaFiltro === 'Todas') {
      return this.registros;
    }
    return this.registros.filter(reg => reg.categoria.toLowerCase() === this.categoriaFiltro.toLowerCase());
  }

  adicionarNovoRegistro(novoRegistro: Registro): void {
    this.registroService.adicionarRegistro(novoRegistro);
  }

  excluirRegistro(id: string): void {
    this.registroService.removerRegistro(id);
  }
}