import { Injectable } from '@angular/core';

interface Credenciales {
  email: string;
  password: string;
}

interface Registro {
  name: string;
  lastname: string;
  address: string;
  number: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Credenciales de ejemplo: Simulan la base de datos
  private readonly email: string = 'admin123@gmail.com';
  private readonly password: string = 'admin123';
  public users: Registro[] = [];

  public iniciaSesion(credenciales: Credenciales) {
    // Todas las interface son el tipo de datos de los objetos

    const { email, password } = credenciales;

    if (email === this.email && password === this.password) {
      return {
        msg: 'Inicio de sesión exitoso',
        status: 200,
      };
    }

    return {
      msg: 'Credenciales invalidas',
      status: 400,
    };
  }

  // public iniciaSesion(email: string, password: string) {
  //   // Todas las interface son el tipo
  //   // de datos de los objetos

  //   if (email === this.email && password === this.password) {
  //     return {
  //       msg: 'Inicio de sesión exitoso',
  //       status: 200,
  //     };
  //   }

  //   return {
  //     msg: 'Credenciales invalidas',
  //     status: 400,
  //   };
  // }
  
  public registro(registro: Registro) {
    // Verificar si el usuario ya existe
    const usuarioExistente = this.users.find(user => user.email === registro.email);
    
    if (usuarioExistente) {
      return {
        msg: 'El usuario ya existe',
        status: 400,
      };
    }

    // Agregar nuevo usuario
    this.users.push(registro);
    
    return {
      msg: 'Registro exitoso',
      status: 200,
    };
  }
}

