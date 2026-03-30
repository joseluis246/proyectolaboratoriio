import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular'; // Usaremos el módulo completo para evitar errores
import { PersonaService } from '../services/persona';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule] 
})
export class HomePage {
  persona = { nombre: '', apellido: '', edad: null, correo: '' };

  constructor(private personaService: PersonaService) {}

  guardarPersona() {
    this.personaService.addPersona(this.persona).subscribe({
      next: (res: any) => {
        alert('Persona guardada con éxito');
        this.persona = { nombre: '', apellido: '', edad: null, correo: '' };
      },
      error: (err: any) => {
        console.error(err);
        alert('Error al conectar con el servidor');
      }
    });
  }
}