import { Routes } from '@angular/router';
import { EmployeesComponent } from './employees/employees.component';
import { EmployeesAddComponent } from './employees/employees-add.component';
import { AttendanceComponent } from './attendance/attendance.component';
import { AttendanceAddComponent } from './attendance/attendance-add.component';
import { PieceRateComponent } from './piece-rate/piece-rate.component';
import { PieceRateAddComponent } from './piece-rate/piece-rate-add.component';
import { SalaryComponent } from './salary/salary.component';
import { SalaryAddComponent } from './salary/salary-add.component';
import { PayslipComponent } from './payslip/payslip.component';
import { PayslipAddComponent } from './payslip/payslip-add.component';

export const HR_ROUTES: Routes = [
  { path: 'employee-directory', component: EmployeesComponent },
  { path: 'employee-directory/add', component: EmployeesAddComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'attendance/add', component: AttendanceAddComponent },
  { path: 'piece-rate-logs', component: PieceRateComponent },
  { path: 'piece-rate-logs/add', component: PieceRateAddComponent },
  { path: 'salary-calculation', component: SalaryComponent },
  { path: 'salary-calculation/add', component: SalaryAddComponent },
  { path: 'pay-slip', component: PayslipComponent },
  { path: 'pay-slip/add', component: PayslipAddComponent },
];
