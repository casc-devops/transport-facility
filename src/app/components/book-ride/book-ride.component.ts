import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RideService } from '../../services/ride.service';

@Component({
  selector: 'app-book-ride',
  templateUrl: './book-ride.component.html',
  styleUrls: ['./book-ride.component.css'],
})
export class BookRideComponent {
  @Input() rideId!: number;
  bookForm: FormGroup;

  constructor(private fb: FormBuilder, private rideService: RideService) {
    this.bookForm = this.fb.group({
      employeeId: ['', Validators.required],
    });
  }

  onBook() {
    if (this.bookForm.valid) {
      this.rideService.bookRide(this.rideId, this.bookForm.value.employeeId).subscribe(success => {
        if (success) {
          alert('Ride booked successfully!');
          this.bookForm.reset();
        } else {
          alert('Booking failed: Invalid employee ID or no vacant seats.');
        }
      });
    }
  }
}