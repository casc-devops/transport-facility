export interface Ride {
  id: number; // Changed from id?: number to make it required
  employeeId: string;
  vehicleType: 'Bike' | 'Car';
  vehicleNo: string;
  vacantSeats: number;
  time: string; // ISO string (e.g., "2025-09-27T21:00:00")
  pickupPoint: string;
  destination: string;
  bookedEmployeeIds: string[];
}