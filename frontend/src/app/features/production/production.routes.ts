import { Routes } from '@angular/router';
import { BatchCreationComponent } from './batch-creation/batch-creation.component';
import { BatchCreationAddComponent } from './batch-creation/batch-creation-add.component';
import { ProductionPlanningComponent } from './production-planning/production-planning.component';
import { ProductionPlanningAddComponent } from './production-planning/production-planning-add.component';

export const PRODUCTION_ROUTES: Routes = [
  { path: 'batch-creation', component: BatchCreationComponent },
  { path: 'batch-creation/add', component: BatchCreationAddComponent },
  { path: 'production-planning', component: ProductionPlanningComponent },
  { path: 'production-planning/add', component: ProductionPlanningAddComponent },
];
