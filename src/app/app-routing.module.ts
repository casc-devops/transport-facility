import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddRideComponent } from './components/add-ride/add-ride.component';
import { PickRideComponent } from './components/pick-ride/pick-ride.component';

const routes: Routes = [
  { path: '', redirectTo: 'pick', pathMatch: 'full' }, // default page
  { path: 'add', component: AddRideComponent },
  { path: 'pick', component: PickRideComponent },
  { path: '**', redirectTo: 'pick' } // wildcard redirect
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
