import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {FormsModule} from "@angular/forms";
import { MainComponent } from './views/main/main.component';
import {SharedModule} from "./shared/shared.module";
import { FilmPageComponent } from './views/film-page/film-page.component';

@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    FilmPageComponent,
  ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        SharedModule
    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
