import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { camping } from '../../models/camping';
import { CompingService } from '../services/comping.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-camping',
  templateUrl: './add-camping.component.html',
  styleUrls: ['./add-camping.component.css']
})
export class AddCampingComponent {

  constructor(private compingService: CompingService, private router: Router){}

  formCamp = new FormGroup({
    desc: new FormControl('', [Validators.minLength(10), Validators.required]),
    nbPlace: new FormControl(null, [Validators.required]),
    dateDebut: new FormControl('', [Validators.required]),
    dateFin: new FormControl('', [Validators.required]),
    etat: new FormControl(false)
  })

  save() {
    const newCamping: camping = {
      id: 0,
      description: this.formCamp.value.desc!,
      nbPlace: this.formCamp.value.nbPlace!,
      dateDebut: new Date(this.formCamp.value.dateDebut!),
      dateFin: new Date(this.formCamp.value.dateFin!),
      etat: this.formCamp.value.etat!
    };

    this.compingService.addCamp(newCamping).subscribe(
      () => this.router.navigate(['/listecamping'])
    );
  }
}