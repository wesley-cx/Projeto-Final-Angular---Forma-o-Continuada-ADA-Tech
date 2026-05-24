import { Component, Input } from '@angular/core'; // 1. Input importado aqui
import { CommonModule } from '@angular/common';   // 2. CommonModule importado aqui

@Component({
  selector: 'app-card-resumo',
  standalone: true, // Garante a arquitetura de componentes independentes
  imports: [CommonModule], // CommonModule inserido no array
  templateUrl: './card-resumo.html',
  styleUrl: './card-resumo.css',
})
export class CardResumo { // Mantive o nome que você definiu para não quebrar outros arquivos
  
  // 3. Os @Inputs ficam aqui dentro. Eles são as "portas de entrada" do componente.
  @Input() titulo: string = '';
  @Input() valor: number = 0;
  @Input() tipoCard: 'positivo' | 'negativo' | 'neutro' = 'neutro';

}
