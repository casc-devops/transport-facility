import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Ride } from '../models/ride.model';

@Injectable({
  providedIn: 'root',
})
export class RideService {
  private rides: Ride[] = [];
  private currentDate = new Date().toISOString().split('T')[0]; // Current day: 2025-09-27

  addRide(ride: Ride): Observable<Ride> {
    const newRide = { ...ride, id: this.rides.length + 1, bookedEmployeeIds: [] };
    if (newRide.time.split('T')[0] === this.currentDate) {
      this.rides.push(newRide);
    }
    return of(newRide);
  }

  getRides(currentTime: string, vehicleType?: string): Observable<Ride[]> {
    const current = new Date(currentTime);
    const oneHour = 60 * 60 * 1000; // 60 minutes in milliseconds
    const filteredRides = this.rides.filter(ride => {
      const rideTime = new Date(ride.time);
      const isToday = ride.time.split('T')[0] === this.currentDate;
      const isWithinTime = Math.abs(rideTime.getTime() - current.getTime()) <= oneHour;
      const matchesVehicle = vehicleType ? ride.vehicleType === vehicleType : true;
      return isToday && isWithinTime && matchesVehicle && ride.vacantSeats > 0;
    });
    return of(filteredRides);
  }

  bookRide(rideId: number, employeeId: string): Observable<boolean> {
    const ride = this.rides.find(r => r.id === rideId);
    if (ride && ride.vacantSeats > 0 && ride.employeeId !== employeeId && !ride.bookedEmployeeIds.includes(employeeId)) {
      ride.vacantSeats--;
      ride.bookedEmployeeIds.push(employeeId);
      return of(true);
    }
    return of(false);
  }
}