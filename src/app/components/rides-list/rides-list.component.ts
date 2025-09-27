import { Component, OnInit } from '@angular/core';
import { RideService } from '../../services/ride.service';
import { Ride } from '../../models/ride.model';

@Component({
  selector: 'app-rides-list',
  templateUrl: './rides-list.component.html',
  styleUrls: ['./rides-list.component.css'],
})
export class RidesListComponent implements OnInit {
  rides: Ride[] = [];
  vehicleTypeFilter: string = '';
  currentTime: string = new Date().toISOString();

  constructor(private rideService: RideService) {}

  ngOnInit() {
    this.loadRides();
  }

  loadRides() {
    this.rideService.getRides(this.currentTime, this.vehicleTypeFilter).subscribe(rides => {
      this.rides = rides;
    });
  }

  filterByVehicleType(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.vehicleTypeFilter = selectElement.value;
    this.loadRides();
  }
}