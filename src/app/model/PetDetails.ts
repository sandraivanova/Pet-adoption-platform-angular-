import {Pet} from "./pet.model";

export interface PetDetails extends Pet {
  description: string;
  type: string;  // Додај го ова
  age: number;
  gender: string;
  location: string;
  vaccinationStatus: string;
}
