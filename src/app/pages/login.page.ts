import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';

interface RespuestaBack {
  msg: string;
  status: number;
}

@Component({
  imports: [ReactiveFormsModule],
  template: `<h1>Login</h1>
    <form class="flex flex-col gap-3" (ngSubmit)="onSubmit()" [formGroup]="formulario">
      <input
        formControlName="correo"
        type="email"
        placeholder="Ingresa tu correo"
        class="bg-red-200 p-2"
      />
      <input
        formControlName="contrasena"
        type="email"
        placeholder="Ingresa tu contraseña"
        class="bg-red-200 p-2"
      />

      <button class="bg-red-600 p-3 rounded-2xl text-white">Ingresar</button>

      <span>{{ respuestaBack().msg }}</span>
    </form>`,
})
export class LoginPage {
  public authService = inject(AuthService);
  public respuestaBack = signal<RespuestaBack>({} as RespuestaBack);

  public formulario = new FormGroup({
    correo: new FormControl('', [Validators.email, Validators.required]),
    contrasena: new FormControl('', [Validators.pattern('admin123')]),
  });

  public onSubmit() {
    // * Procesar los datos del formulario

    // ? Primera forma de usar el método del servicio con un solo parametro
    // const credenciales = {
    //   email: this.formulario.value.correo ?? '',
    //   password: this.formulario.value.contasena ?? '',
    // };

    // cons respuesta = this.authService.iniciaSesion(credenciales)

    // ? Segunda forma de usar el método del servicio con mas de un parametro
    const correo = this.formulario.value.correo ?? '';
    const contrasena = this.formulario.value.contrasena ?? '';

    const respuesta = this.authService.iniciaSesion(correo, contrasena);

    this.respuestaBack.set(respuesta);
  }
}
