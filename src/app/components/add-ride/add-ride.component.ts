import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RideService } from '../../services/ride.service';

@Component({
  selector: 'app-add-ride',
  templateUrl: './add-ride.component.html',
  styleUrls: ['./add-ride.component.css'],
})
export class AddRideComponent {
  rideForm: FormGroup;

  constructor(private fb: FormBuilder, private rideService: RideService) {
    this.rideForm = this.fb.group({
      employeeId: ['', Validators.required],
      vehicleType: ['', Validators.required],
      vehicleNo: ['', Validators.required],
      vacantSeats: ['', [Validators.required, Validators.min(1)]],
      time: ['', Validators.required],
      pickupPoint: ['', Validators.required],
      destination: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.rideForm.valid) {
      this.rideService.addRide(this.rideForm.value).subscribe(() => {
        alert('Ride added successfully!');
        this.rideForm.reset();
      });
    }
  }
}