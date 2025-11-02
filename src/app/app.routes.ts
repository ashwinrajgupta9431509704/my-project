import { Routes } from '@angular/router';
import { PredictComponent } from './predict/predict';

// Export a simple router config. The root path renders the PredictComponent.
export const routes: Routes = [
	{ path: '', component: PredictComponent },
	// fallback redirect (optional)
	{ path: '**', redirectTo: '' }
];

