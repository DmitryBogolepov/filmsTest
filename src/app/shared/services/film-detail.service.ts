import { Injectable } from '@angular/core';
import {FullFilm} from "../../../types/films.type";

@Injectable({
  providedIn: 'root'
})
export class FilmDetailService {
  private filmData: FullFilm | null = null;


  setFilm(film: FullFilm) {
    this.filmData = film;
  }

  getFilm(): FullFilm | null {
    return this.filmData;
  }
  constructor() { }
}
