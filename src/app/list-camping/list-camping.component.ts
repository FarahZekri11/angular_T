import { Component, OnInit } from '@angular/core';
import { camping } from '../../models/camping';
import { CompingService } from '../services/comping.service';

@Component({
  selector: 'app-list-camping',
  templateUrl: './list-camping.component.html',
  styleUrls: ['./list-camping.component.css'] // ✅ corrected from styleUrl to styleUrls
})
export class ListCampingComponent implements OnInit {
  campings: camping[] = [];
  error = '';
  loading = false;

  constructor(private compingService: CompingService) {}

  ngOnInit(): void {
    this.fetchCampings();
  }

  fetchCampings(): void {
    this.loading = true;
    this.compingService.getAllcamp().subscribe({
      next: (data) => {
        this.campings = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur de chargement des campings';
        this.loading = false;
      }
    });
  }

  deleteCamping(id: number): void {
    if (!confirm('Voulez-vous vraiment supprimer ce camping ?')) return;
    this.compingService.delete(id).subscribe({
      next: () => this.fetchCampings(),
      error: () => alert('Échec de la suppression')
    });
  }
}
