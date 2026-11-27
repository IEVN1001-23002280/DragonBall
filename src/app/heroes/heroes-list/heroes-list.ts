import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IHeroes, IDragonBallResponse } from '../heroes';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  muestraImage: boolean = true;
  listFilter: string = '';
  cargando: boolean = true;
  heroes: IHeroes[] = [];

  private apiUrl = 'https://dragonball-api.com/api/characters?limit=58';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const guardados = localStorage.getItem('dbz_heroes');
    if (guardados) {
      this.heroes = JSON.parse(guardados);
      this.cargando = false;
      this.cdr.detectChanges();
      return;
    }

    this.http.get<IDragonBallResponse>(this.apiUrl).subscribe({
      next: (res) => {
        this.heroes = res.items;
        localStorage.setItem('dbz_heroes', JSON.stringify(res.items));
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar personajes:', err);
        this.cargando = false;
        this.cdr.detectChanges();
      },
    });
  }

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }
}