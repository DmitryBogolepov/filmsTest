import { NgModule } from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import { LayoutComponent } from './layout/layout.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import {RouterLinkWithHref, RouterOutlet} from "@angular/router";
import { CardComponent } from './components/card/card.component';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    LayoutComponent,
    HeaderComponent,
    FooterComponent,
    CardComponent,
  ],
  exports: [
    CardComponent
  ],
    imports: [
        CommonModule,
        RouterOutlet,
        NgOptimizedImage,
        HttpClientModule,
        RouterLinkWithHref
    ]
})
export class SharedModule { }
