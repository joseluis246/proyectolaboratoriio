import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonaService {
  // Esta es la URL de tu backend que ya tienes corriendo en la otra terminal
  private API_URL = 'http://localhost:3000/api/personas';

  constructor(private http: HttpClient) { }

  // Función para guardar una nueva persona
  addPersona(persona: any): Observable<any> {
    return this.http.post(this.API_URL, persona);
  }
}
