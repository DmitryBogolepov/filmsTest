import {Component, Input, OnInit} from '@angular/core';
import {DisplayFilm} from "../../../../types/films.type";

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {
  @Input() film!:DisplayFilm;
  constructor() { }

  ngOnInit(): void {
  }

}
