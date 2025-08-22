import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PetService } from '../../services/pet.service';
import { PetDetails } from '../../model/PetDetails';

@Component({
  selector: 'app-find-pet',
  templateUrl: './find-pet.component.html',
  styleUrls: ['./find-pet.component.css']
})
export class FindPetComponent implements OnInit {
  searchForm!: FormGroup;
  filteredPets: PetDetails[] = [];

  constructor(private fb: FormBuilder, private petService: PetService) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      type: [''],
      breed: [''],
      age: [''],
      gender: [''],
      location: ['']
    });

    // Initially fetch all pets or set a default filter
    this.fetchPets();
  }

  onSearch(): void {
    this.fetchPets();
  }

  private fetchPets(): void {
    const { type, breed, age, gender, location } = this.searchForm.value;

    this.petService.getPets().subscribe((pets: PetDetails[]) => {
      this.filteredPets = pets.filter(pet =>
        (!type || pet.type.toLowerCase().includes(type.toLowerCase())) &&
        (!breed || pet.breed.toLowerCase().includes(breed.toLowerCase())) &&
        (!age || pet.age === +age) &&
        (!gender || pet.gender === gender) &&
        (!location || pet.location.toLowerCase().includes(location.toLowerCase()))
      );
    });
  }
}
