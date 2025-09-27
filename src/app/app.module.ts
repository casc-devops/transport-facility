import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { AddRideComponent } from './components/add-ride/add-ride.component';
import { RidesListComponent } from './components/rides-list/rides-list.component';
import { BookRideComponent } from './components/book-ride/book-ride.component';

@NgModule({
  declarations: [
    AppComponent,
    AddRideComponent,
    RidesListComponent,
    BookRideComponent,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}