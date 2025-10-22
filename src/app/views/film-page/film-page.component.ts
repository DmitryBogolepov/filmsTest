import { Component, OnInit } from '@angular/core';
import {FilmDetailService} from "../../shared/services/film-detail.service";
import {FullFilm} from "../../../types/films.type";
import {ActivatedRoute} from "@angular/router";
import {FilmsService} from "../../shared/services/films.service";

@Component({
  selector: 'app-film-page',
  templateUrl: './film-page.component.html',
  styleUrls: ['./film-page.component.scss']
})
export class FilmPageComponent implements OnInit {
  film: FullFilm | null = null;

  constructor(private filmDetailService: FilmDetailService, private route: ActivatedRoute, private filmsService: FilmsService) {}

  ngOnInit(): void {
    this.film = this.filmDetailService.getFilm();

    const id = this.route.snapshot.paramMap.get('id');

    if ((!this.film || this.film.imdbID !== id) && id) {
      this.filmsService.getMovieDetails(id).subscribe((data: FullFilm) => {
        this.film = data;
        this.filmDetailService.setFilm(data);
      });
    }
  }

}
