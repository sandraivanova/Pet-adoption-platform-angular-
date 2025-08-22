import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {FindPetComponent} from "./components/find-pet/find-pet.component";
import {HomeComponent} from "./components/home/home.component";
import {PetProfileComponent} from "./components/pet-profile/pet-profile.component";
import {AnimalShelterComponent} from "./components/animal-shelter/animal-shelter.component";
import {DonateNowComponent} from "./components/donate-now/donate-now.component";
import {BecomeAVolunteerComponent} from "./components/become-a-volunteer/become-a-volunteer.component";
import {LoginComponent} from "./components/login/login.component";
import {AuthGuard} from "./guards/auth.guard";
import {ThankYouComponent} from "./components/thank-you/thank-you.component";
import {AdoptionProcessComponent} from "./components/adoption-process/adoption-process.component";

const routes: Routes = [
  // {path: '', redirectTo: '/find-pet', pathMatch: 'full'},
  { path: '', component: HomeComponent }, // Default route

  {path: 'home', component: HomeComponent},
  {path: "find-pet", component: FindPetComponent},
  {path: 'pet-profile/:id', component: PetProfileComponent},
  {path: "animal-shelter", component: AnimalShelterComponent},
  {path: 'donate', component: DonateNowComponent, canActivate: [AuthGuard]},
  {path: 'volunteer', component: BecomeAVolunteerComponent, canActivate: [AuthGuard]},
  {path: 'login', component: LoginComponent},
  { path: 'adopt', component: AdoptionProcessComponent, canActivate: [AuthGuard] },
  {path: 'thankyou', component: ThankYouComponent},
  {path:"backHome", component:HomeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
