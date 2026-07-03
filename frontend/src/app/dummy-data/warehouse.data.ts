export interface Warehouse {
  warehouseCode: string;
  warehouseName: string;
  location: string;
  manager: string;
  capacity: number;
  status: 'Active' | 'Inactive';
}

export const warehouseData: Warehouse[] = [
  {
    warehouseCode: "WH-001",
    warehouseName: "Central Hub",
    location: "Mumbai South",
    manager: "Rajesh Kumar",
    capacity: 50000,
    status: "Active"
  },
  {
    warehouseCode: "WH-002",
    warehouseName: "Northern Distribution",
    location: "Delhi NCR",
    manager: "Amit Sharma",
    capacity: 75000,
    status: "Active"
  },
  {
    warehouseCode: "WH-003",
    warehouseName: "East Coast Storage",
    location: "Chennai",
    manager: "Vikram Singh",
    capacity: 30000,
    status: "Inactive"
  },
  {
    warehouseCode: "WH-004",
    warehouseName: "Export Facility",
    location: "Kochi Port",
    manager: "Mohammed Ali",
    capacity: 45000,
    status: "Active"
  }
];
