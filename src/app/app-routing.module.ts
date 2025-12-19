import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFoundComponent } from './not-found/not-found.component';
import { ListCampingComponent } from './list-camping/list-camping.component';
import { AddCampingComponent } from './add-camping/add-camping.component';

const routes: Routes = [
    { path : 'addcamping' , component: AddCampingComponent },
    { path : 'listecamping' , component: ListCampingComponent },
    { path : '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
