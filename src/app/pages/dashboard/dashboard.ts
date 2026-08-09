import { Component, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

// Registrar todos los componentes estándar de Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements AfterViewInit, OnDestroy {
  @ViewChild('skillsCanvas') skillsCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('projectsCanvas') projectsCanvas!: ElementRef<HTMLCanvasElement>;

  private skillsChartInstance?: Chart;
  private projectsChartInstance?: Chart;

  ngAfterViewInit(): void {
    this.renderSkillsChart();
    this.renderProjectsChart();
  }

  ngOnDestroy(): void {
    // Destruir instancias al salir del componente para evitar fugas de memoria
    this.skillsChartInstance?.destroy();
    this.projectsChartInstance?.destroy();
  }

  private renderSkillsChart(): void {
    const ctx = this.skillsCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.skillsChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Angular', 'TypeScript', 'Ionic', 'RxJS / Signals', 'Firebase', 'CSS/SCSS', 'HTML5'],
        datasets: [{
          label: 'Nivel de Dominio (%)',
          data: [90, 85, 80, 85, 75, 90, 95],
          backgroundColor: [
            'rgba(221, 0, 49, 0.7)',   // Angular Red
            'rgba(49, 120, 198, 0.7)',  // TS Blue
            'rgba(56, 128, 255, 0.7)',  // Ionic Blue
            'rgba(183, 28, 28, 0.7)',   // RxJS Dark Red
            'rgba(255, 202, 40, 0.7)',  // Firebase Yellow
            'rgba(41, 101, 241, 0.7)',  // CSS Blue
            'rgba(228, 77, 38, 0.7)'    // HTML Orange
          ],
          borderColor: [
            '#dd0031', '#3178c6', '#3880ff', '#b71c1c', '#ffca28', '#2965f1', '#e44d26'
          ],
          borderWidth: 1.5,
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            title: {
              display: true,
              text: 'Porcentaje (%)'
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (context) => ` Dominio: ${context.raw}%`
            }
          }
        }
      }
    });
  }

  private renderProjectsChart(): void {
    const ctx = this.projectsCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.projectsChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Desarrollo Web (Angular)', 'Móvil / Híbrido (Ionic)', 'Proyectos Académicos', 'Herramientas / Dashboards'],
        datasets: [{
          data: [2, 1, 2, 1],
          backgroundColor: [
            '#0284c7',
            '#38bdf8',
            '#0f172a',
            '#64748b'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }
}