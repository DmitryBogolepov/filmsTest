import { Component, OnInit } from '@angular/core';
import {FilmsService} from "../../shared/services/films.service";
import {DisplayFilm, FullFilm, OmdbFilm} from "../../../types/films.type"
import {Router} from "@angular/router";
import {FilmDetailService} from "../../shared/services/film-detail.service";
@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {
  allFilms: DisplayFilm[] = [];
  films:DisplayFilm[] | undefined =[]
  constructor(private filmsService:FilmsService,private router:Router,private filmDetailService:FilmDetailService) { }

  ngOnInit(): void {
    this.loadFilms('batman');
  }
  openFilm(film: DisplayFilm) {
    this.filmsService.getMovieDetails(film.imdbID).subscribe((fullFilm: FullFilm) => {
      this.filmDetailService.setFilm(fullFilm);
      this.router.navigate(['/film', film.imdbID]);
    });
  }
  loadFilms(query: string) {
    this.filmsService.searchMovies(query).subscribe((data: OmdbFilm[]) => {
      const topFilms = data.slice(0, 9);

      topFilms.forEach((film, index) => {
        this.filmsService.getMovieDetails(film.imdbID).subscribe(details => {
          const displayFilm: DisplayFilm = {
            name: details.Title,
            year: +details.Year,
            rating: +details.imdbRating || 0,
            image: details.Poster !== 'N/A' ? details.Poster : 'assets/images/no-poster.jpg',
            imdbID: film.imdbID
          };
          this.allFilms[index] = displayFilm;
          this.films = [...this.allFilms];
        });
      });
    });
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value.trim().toLowerCase();

    if (!value) {
      this.films = [...this.allFilms];
      return;
    }

    this.films = this.allFilms.filter(film =>
      film.name.toLowerCase().includes(value)
    );
  }

}
