import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";
import {map, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class FilmsService {
  private readonly apiUrl = 'https://www.omdbapi.com/';
  private readonly apiKey = '92bb3188';
  constructor(private http:HttpClient,private router:Router) { }

  searchMovies(query: string): Observable<any> {
    return this.http.get<{ Search?: any[] }>(`${this.apiUrl}?apikey=${this.apiKey}&s=${query}&type=movie`)
      .pipe(
        map(res => res.Search || [])
      );
  }
  getMovieDetails(id: string) {
    return this.http.get<any>(`${this.apiUrl}?apikey=${this.apiKey}&i=${id}`);
  }
}

