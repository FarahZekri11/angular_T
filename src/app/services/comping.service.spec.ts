import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { camping } from '../../models/camping';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompingService {
  private Url = 'http://localhost:3000/campings';

  constructor(private http: HttpClient) {}

  getAllcamp() {
    return this.http.get<camping[]>(this.Url);
  }

  addCamp(camp: camping) {
    return this.http.post<camping>(this.Url, camp);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.Url}/${id}`);
  }
}