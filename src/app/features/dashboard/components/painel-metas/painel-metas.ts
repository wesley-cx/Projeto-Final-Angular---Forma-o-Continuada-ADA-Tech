import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necessário para o select interativo

@Component({
  selector: 'app-painel-metas',
  standalone: true,
  imports: [CommonModule, FormsModule], // Não esqueça o FormsModule aqui
  templateUrl: './painel-metas.html',
  styleUrl: './painel-metas.css'
})
export class PainelMetas implements OnChanges {
  // Recebe os dados financeiros atuais do Dashboard
  @Input() totalEntradas: number = 0;
  @Input() totalSaidas: number = 0;

  // Estado inicial do perfil
  perfilSelecionado: number = 0.5; 
  perfis = [
    { nome: 'Conservador (Limite de 50% das Entradas)', valor: 0.5 },
    { nome: 'Moderado (Limite de 70% das Entradas)', valor: 0.7 },
    { nome: 'Arrojado (Limite de 90% das Entradas)', valor: 0.9 }
  ];

  // Variáveis de projeção
  tetoGastos: number = 0;
  saldoMeta: number = 0;
  gastoDiario: number = 0;
  diasRestantes: number = 0;
  status: 'Positiva' | 'Alerta' | 'Negativa' = 'Positiva';

  // O OnChanges garante que a conta seja refeita toda vez que o saldo mudar ou o usuário trocar de perfil
  ngOnChanges(): void {
    this.calcularProjecao();
  }

  // Função disparada no HTML quando o usuário muda a caixa de seleção
  aoMudarPerfil(): void {
    this.calcularProjecao();
  }

  private calcularProjecao(): void {
    // 1. Cálculo de tempo (Dias restantes no mês)
    const hoje = new Date();
    const ultimoDiaMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0).getDate();
    const diaAtual = hoje.getDate();
    
    // Se for o último dia do mês, consideramos 1 dia para evitar divisão por zero
    this.diasRestantes = (ultimoDiaMes - diaAtual) === 0 ? 1 : (ultimoDiaMes - diaAtual);

    // 2. Matemática Financeira
    this.tetoGastos = this.totalEntradas * this.perfilSelecionado;
    this.saldoMeta = this.tetoGastos - this.totalSaidas;
    this.gastoDiario = this.saldoMeta / this.diasRestantes;

    // 3. Auditoria de Status
    if (this.saldoMeta < 0) {
      this.status = 'Negativa'; // Estourou o teto
    } else if (this.saldoMeta < (this.tetoGastos * 0.2)) {
      this.status = 'Alerta'; // Sobrou menos de 20% da meta, perigo
    } else {
      this.status = 'Positiva'; // Saudável
    }
  }
}

