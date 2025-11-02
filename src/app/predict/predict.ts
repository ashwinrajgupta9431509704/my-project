import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Chart, registerables } from 'chart.js';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { CommonModule, DecimalPipe } from '@angular/common';

Chart.register(...registerables);

@Component({
  selector: 'app-predict',
  standalone: true,
  imports: [HttpClientModule, FormsModule, CommonModule, DecimalPipe],
  templateUrl: './predict.html',
  styleUrls: ['./predict.css']
})
export class PredictComponent {
  // 🧾 10 Input Fields (modify names to match your dataset columns)
  itemType = '';
  itemFatContent = '';
  outletSize = '';
  outletLocationType = '';
  outletType = '';
  itemVisibility: number | null = null;
  itemWeight: number | null = null;
  itemMRP: number | null = null;
  year: number | null = null;
  month: number | null = null;

  predictedDemand: number | null = null;
  loading = false;
  error = '';

  chartLabels: string[] = [];
  chartData: number[] = [];
  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: this.chartLabels,
    datasets: [{
      data: this.chartData,
      label: 'Predicted Demand',
      fill: true,
      tension: 0.4,
      borderColor: '#007bff',
      backgroundColor: 'rgba(0,123,255,0.2)',
      pointBackgroundColor: '#007bff'
    }]
  };
  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Demand Prediction Trend' }
    }
  };

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (!this.itemType || !this.itemFatContent || !this.outletType || !this.month) {
      this.error = '⚠️ Please fill all required fields.';
      return;
    }

    this.error = '';
    this.loading = true;

    // 🧠 Prepare payload matching Flask model input
    const payload = {
      Item_Type: this.itemType,
      Item_Fat_Content: this.itemFatContent,
      Outlet_Size: this.outletSize,
      Outlet_Location_Type: this.outletLocationType,
      Outlet_Type: this.outletType,
      Item_Visibility: this.itemVisibility,
      Item_Weight: this.itemWeight,
      Item_MRP: this.itemMRP,
      Year: this.year,
      Month: this.month
    };

    this.http.post<any>('http://127.0.0.1:5000/predict', payload).subscribe({
      next: (res) => {
        this.predictedDemand = res.predicted_demand;
        this.loading = false;

        if (this.predictedDemand !== null) {
          this.chartLabels.push(`Month ${this.month}`);
          this.chartData.push(this.predictedDemand);
          this.lineChartData = {
            labels: [...this.chartLabels],
            datasets: [{
              ...this.lineChartData.datasets[0],
              data: [...this.chartData]
            }]
          };
        }
      },
      error: (err) => {
        this.error = '❌ Prediction failed. Check backend.';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
