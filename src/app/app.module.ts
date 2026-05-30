import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassDahsboardComponent } from './shared/component/pass-dahsboard/pass-dahsboard.component';
import { PassCardComponent } from './shared/component/pass-card/pass-card.component';
import { PassCountComponent } from './shared/component/pass-count/pass-count.component';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatDividerModule} from '@angular/material/divider';
import { GetConfirmComponent } from './shared/component/pass-card/get-confirm/get-confirm.component';


@NgModule({
  declarations: [
    AppComponent,
    PassDahsboardComponent,
    PassCardComponent,
    PassCountComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    MatDividerModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
