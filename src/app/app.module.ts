import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { FindPetComponent } from './components/find-pet/find-pet.component';
import { PetProfileComponent } from './components/pet-profile/pet-profile.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AnimalShelterComponent } from './components/animal-shelter/animal-shelter.component';
import { DonateNowComponent } from './components/donate-now/donate-now.component';
import { FormsModule } from '@angular/forms';
import { BecomeAVolunteerComponent } from './components/become-a-volunteer/become-a-volunteer.component';
import {LoginComponent} from "./components/login/login.component";
import { ThankYouComponent } from './components/thank-you/thank-you.component';
import { AdoptionProcessComponent } from './components/adoption-process/adoption-process.component'; // Import FormsModule


@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    NavbarComponent,
    HomeComponent,
    FindPetComponent,
    PetProfileComponent,
    AnimalShelterComponent,
    DonateNowComponent,
    BecomeAVolunteerComponent,
    LoginComponent,
    ThankYouComponent,
    AdoptionProcessComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    ReactiveFormsModule


  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
