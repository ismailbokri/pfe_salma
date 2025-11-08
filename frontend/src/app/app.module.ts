import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { SignupComponent } from './components/signup/signup.component';

@NgModule({
  declarations: [
  ],
  imports: [
    BrowserModule,
    AppComponent,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    SignupComponent, // ✅ importer ici au lieu de déclarer
    RouterModule.forRoot([
      { path: 'signup', component: SignupComponent }
    ])
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
