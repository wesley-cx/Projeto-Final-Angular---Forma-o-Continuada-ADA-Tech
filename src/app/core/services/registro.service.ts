import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Registro } from '../models/registro.model';

@Injectable({
  providedIn: 'root'
})
export class RegistroService {
  private readonly STORAGE_KEY = 'financas_registros';

  // O BehaviorSubject guarda o estado atual e avisa quem estiver "escutando"
  private registrosSubject = new BehaviorSubject<Registro[]>(this.carregarDoStorage());

  // Componentes vão se inscrever (subscribe) neste Observable para reagir a mudanças
  registros$: Observable<Registro[]> = this.registrosSubject.asObservable();

  constructor() {}

  // Busca os dados iniciais do LocalStorage
  private carregarDoStorage(): Registro[] {
    const dados = localStorage.getItem(this.STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
  }

  // Atualiza o LocalStorage e notifica todos os componentes inscritos
  private atualizarEstado(novosRegistros: Registro[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(novosRegistros));
    this.registrosSubject.next(novosRegistros);
  }

  adicionarRegistro(registro: Registro): void {
    const registrosAtuais = this.registrosSubject.getValue();
    const novaLista = [...registrosAtuais, registro];
    this.atualizarEstado(novaLista);
  }

  removerRegistro(id: string): void {
    const registrosAtuais = this.registrosSubject.getValue();
    const novaLista = registrosAtuais.filter(reg => reg.id !== id);
    this.atualizarEstado(novaLista);
  }
}