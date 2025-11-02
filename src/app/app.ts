import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PredictComponent } from './predict/predict';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PredictComponent, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'demand';
}
