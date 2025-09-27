import { Component, OnInit } from '@angular/core';
import { Ride, VehicleType } from '../../models/ride.model';
import { RideService } from '../../services/ride.service';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-pick-ride',
  templateUrl: './pick-ride.component.html',
  styleUrls: ['./pick-ride.component.css']
})
export class PickRideComponent implements OnInit {
  rides: Ride[] = [];
  vehicleTypes: (VehicleType | 'All')[] = ['All', 'Bike', 'Car'];
  filterForm: FormGroup;
  message = '';

  constructor(private rs: RideService, private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      vehicleType: new FormControl('All'),
      time: new FormControl(''),
      currentEmployeeId: new FormControl('')
    });
  }

  ngOnInit() {
    this.reload();
  }

  reload() {
    this.rides = this.rs.getAll();
  }

  applyFilters() {
    this.message = '';
    const vt = this.filterForm.get('vehicleType')?.value;
    const time = this.filterForm.get('time')?.value;

    let list = this.rs.filterByVehicleType(vt);

    if (time) {
      const target = new Date(time);
      list = list.filter(r => {
        const rtime = new Date(r.time);
        return Math.abs(rtime.getTime() - target.getTime()) <= 60 * 60 * 1000;
      });
    }

    this.rides = list;
  }

  book(ride: Ride) {
    const emp = this.filterForm.get('currentEmployeeId')?.value?.trim();
    if (!emp) {
      this.message = 'Enter your Employee ID to book.';
      return;
    }
    const res = this.rs.bookRide(ride.id, emp);
    this.message = res.success ? 'Booked successfully' : (res.message || 'Failed to book');
    if (res.success) this.reload();
  }

  clearFilters() {
    this.filterForm.reset({ vehicleType: 'All', time: '', currentEmployeeId: '' });
    this.reload();
  }
}
