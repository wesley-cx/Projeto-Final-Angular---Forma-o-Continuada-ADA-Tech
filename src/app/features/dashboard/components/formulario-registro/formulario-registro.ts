import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
// Importações necessárias para formulários reativos
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Registro } from '../../../../core/models/registro.model';
@Component({
  selector: 'app-formulario-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // Importante adicionar o ReactiveFormsModule aqui
  templateUrl: './formulario-registro.html',
  styleUrl: './formulario-registro.css'
})
export class FormularioRegistro {
  // @Output é a exigência do escopo: o filho avisa o pai que um novo registro foi criado
  @Output() registroAdicionado = new EventEmitter<Registro>();
  
  form: FormGroup;
  dataMaximaPermitida: string;

  constructor(private fb: FormBuilder) {
    // Pega a data de hoje no formato YYYY-MM-DD para bloquear datas futuras no HTML
    this.dataMaximaPermitida = new Date().toISOString().split('T')[0];

    // Estrutura as regras de obrigatoriedade dos campos
    this.form = this.fb.group({
      descricao: ['', Validators.required],
      tipo: ['Entrada', Validators.required],
      categoria: ['', Validators.required],
      data: [this.dataMaximaPermitida, Validators.required],
      valor: [null, [Validators.required, Validators.min(0.01)]]
    });
  }

  salvarRegistro(): void {
    if (this.form.valid) {
      const valores = this.form.value;

      // Regra de Negócio: Bloqueio de data futura no código (Dupla verificação)
      if ((valores.tipo === 'Entrada' || valores.tipo === 'Saida') && valores.data > this.dataMaximaPermitida) {
        alert('Erro: Não é permitido registrar Entradas ou Saídas com datas futuras.');
        return;
      }

      // Monta o objeto final cumprindo a regra do ID único
      const novoRegistro: Registro = {
        id: crypto.randomUUID(), // Gera o ID automaticamente, oculto do usuário
        descricao: valores.descricao,
        tipo: valores.tipo,
        categoria: valores.categoria,
        data: valores.data,
        valor: Number(valores.valor)
      };

      // Dispara o evento para o Dashboard (Pai) informando o novo dado
      this.registroAdicionado.emit(novoRegistro);
      
      // Limpa o formulário para a próxima inserção
      this.form.reset({ tipo: 'Entrada', data: this.dataMaximaPermitida });
    }
  }
}