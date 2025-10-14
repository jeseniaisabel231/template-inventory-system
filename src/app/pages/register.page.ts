import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';

interface RespuestaBack {
  msg: string;
  status: number;
}
@Component({
  imports: [ReactiveFormsModule],
  template: `<h1>Registro</h1>
    <form class="flex flex-col gap-3" [formGroup]="formularioRegistro" (ngSubmit)="onSubmit()">
      <input
        formControlName="nombre"
        type="text"
        placeholder="Ingresa tu nombre"
        class="bg-red-200 p-2"
      />
      <input
        formControlName="apellido"
        type="text"
        placeholder="Ingresa tu apellido"
        class="bg-red-200 p-2"
      />
      <input
        formControlName="direccion"
        type="text"
        placeholder="Ingresa tu direccion"
        class="bg-red-200 p-2"
      />
      <input
        formControlName="numero"
        type="number"
        placeholder="Ingresa tu numero"
        class="bg-red-200 p-2"
      />
      <input
        formControlName="correo"
        type="email"
        placeholder="Ingresa tu correo"
        class="bg-red-200 p-2"
      />
      <input
        formControlName="contrasena"
        type="password"
        placeholder="Ingresa tu contrasena"
        class="bg-red-200 p-2"
      />

      <button class="bg-red-600 p-3 rounded-2xl text-white">Registrarse</button>
      <span>{{ respuestaBack().msg }}</span>
    </form>`,
})
export class RegisterPage {
  public authService = inject(AuthService);
  public respuestaBack = signal<RespuestaBack>({} as RespuestaBack);

  public formularioRegistro = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/),
    ]),
    lastname: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/),
    ]),
    address: new FormControl('', [Validators.required, Validators.minLength(5)]),
    number: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/),
    ]),
  });

  public onSubmit() {
    const credencialesRegistro = {
      name: this.formularioRegistro.value.name ?? '',
      lastname: this.formularioRegistro.value.lastname ?? '',
      address: this.formularioRegistro.value.address ?? '',
      number: this.formularioRegistro.value.number ?? '',
      email: this.formularioRegistro.value.email ?? '',
      password: this.formularioRegistro.value.password ?? '',
    };
    const respuestaRegistro = this.authService.registro(credencialesRegistro);
    this.respuestaBack.set(respuestaRegistro);
  }
}
