import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  technologies: string[];
  codeSnippet: string;
  videoUrl?: string;
  repoUrl: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class PortfolioComponent {
  // Categoría seleccionada para filtrar
  selectedCategory = signal<string>('Todos');

  // Estado del acordeón desplegable por proyecto (ID del proyecto abierto)
  expandedAccordion = signal<string | null>(null);

  // Proyecto seleccionado para ver en el carrusel de evidencias
  activeProject = signal<Project | null>(null);
  currentImageIndex = signal<number>(0);

  // Lista de proyectos personales
  projects: Project[] = [
    {
      id: 'proj-1',
      title: 'Zoneless Time Visualizer',
      category: 'Web App',
      description: 'Aplicación para la representación visual del tiempo utilizando Angular Signals y animaciones personalizadas sin librerías de UI externas.',
      images: [
        '/tiempopic1.png',
        '/tiempopic2.png'
      ],
      technologies: ['Angular', 'TypeScript', 'CSS3', 'Signals'],
      codeSnippet: `// Manejo de estado reactivo con Signals
readonly timeState = signal({ hours: 0, minutes: 0, seconds: 0 });
readonly formattedTime = computed(() => {
  const { hours, minutes, seconds } = this.timeState();
  return \`\${hours}:\${minutes}:\${seconds}\`;
});`,
      repoUrl: 'https://github.com/Lumi1313/visualizador-tiempo'
    },
    {
      id: 'proj-2',
      title: 'Movie Catalog App',
      category: 'Mobile / Web',
      description: 'Catálogo de películas y series integrado con la API de TMDB y Firebase Firestore para autenticación y favoritos.',
      images: [
        '/moviepic1.png',
        '/moviepic2.png'
      ],
      technologies: ['Ionic', 'Angular', 'Firebase', 'TMDB API'],
      codeSnippet: `// Servicio de consulta a la API de películas
getPopularMovies(): Observable<MovieResponse> {
  return this.http.get<MovieResponse>(\`\${this.apiUrl}/movie/popular?api_key=\${this.apiKey}\`);
}`,
      repoUrl: 'https://github.com/Lumi1313/rotten-tomatoes-clone-uru-3gf3oc'
    }
  ];

  // Proyectos filtrados según la categoría seleccionada
  filteredProjects = computed(() => {
    const category = this.selectedCategory();
    if (category === 'Todos') return this.projects;
    return this.projects.filter(p => p.category === category);
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  toggleAccordion(projectId: string): void {
    if (this.expandedAccordion() === projectId) {
      this.expandedAccordion.set(null);
    } else {
      this.expandedAccordion.set(projectId);
    }
  }

  openCarousel(project: Project): void {
    this.activeProject.set(project);
    this.currentImageIndex.set(0);
  }

  closeCarousel(): void {
    this.activeProject.set(null);
  }

  nextImage(): void {
    const project = this.activeProject();
    if (project) {
      this.currentImageIndex.update(idx => (idx + 1) % project.images.length);
    }
  }

  prevImage(): void {
    const project = this.activeProject();
    if (project) {
      this.currentImageIndex.update(idx => (idx - 1 + project.images.length) % project.images.length);
    }
  }
}