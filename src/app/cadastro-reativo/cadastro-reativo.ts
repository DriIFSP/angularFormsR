import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { inject } from '@angular/core';

interface CampoConfig {
  label: string;
  control: 'nome' | 'creci' | 'celular' | 'pix';
  type: 'text' | 'tel';
  placeholder: string;
}

@Component({
  selector: 'app-cadastro-reativo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro-reativo.html',
  styleUrl: './cadastro-reativo.scss',
})

export class CadastroReativo {
  campos: CampoConfig[] = [
    { label: 'Nome', control: 'nome', type: 'text', placeholder: 'Seu nome' },
    { label: 'CRECI', control: 'creci', type: 'text', placeholder: 'Ex: 27016J' },
    { label: 'Celular', control: 'celular', type: 'tel', placeholder: '(11) 99999-9999' },
    { label: 'Chave Pix', control: 'pix', type: 'text', placeholder: 'CPF, e-mail, telefone ou aleatória' },
  ];


  private fb = inject(FormBuilder);

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    creci: ['', [Validators.required, Validators.minLength(4)]],
    celular: ['', [Validators.required, Validators.minLength(10)]],
    pix: ['', [Validators.required, Validators.minLength(5)]],

  });


  enviar() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const dados = this.form.value;

    alert(
      `Enviado!\n` +
      `Nome: ${dados.nome}\n` +
      `CRECI: ${dados.creci}\n` +
      `Celular: ${dados.celular}\n` +
      `Pix: ${dados.pix}`
    );
  }

  limpar() {
    this.form.reset({ nome: '', creci: '', celular: '', pix: '' });
  }

  erro(campo: 'nome' | 'creci' | 'celular' | 'pix'): string {
    const c = this.form.get(campo);

    if (!c || !c.touched || !c.errors) return '';

    if (c.errors['required']) {
      return 'Campo obrigatório.';
    }

    if (c.errors['minlength']) {
      return `Mínimo de ${c.errors['minlength'].requiredLength} caracteres.`;
    }

    return 'Valor inválido.';
  }

  temErro(campo: 'nome' | 'creci' | 'celular' | 'pix'): boolean {
    return this.erro(campo) !== '';
  }


  formatarCelular(valor: string): string {
    // Remove tudo que não for número
    const numeros = valor.replace(/\D/g, '');

    // Limita a 11 dígitos (DDD + 9 dígitos)
    const limitado = numeros.substring(0, 11);

    // Aplica máscara progressiva
    if (limitado.length <= 2) {
      return `(${limitado}`;
    }

    if (limitado.length <= 7) {
      return `(${limitado.substring(0, 2)}) ${limitado.substring(2)}`;
    }

    return `(${limitado.substring(0, 2)}) ${limitado.substring(2, 7)}-${limitado.substring(7)}`;
  }


  onInputCelular(event: Event) {
    const input = event.target as HTMLInputElement;

    const formatado = this.formatarCelular(input.value);

    // Atualiza o valor do campo no formulário
    this.form.get('celular')?.setValue(formatado, { emitEvent: false });
  }
}


