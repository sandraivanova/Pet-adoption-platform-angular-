import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PetService } from '../../services/pet.service';
import { PetDetails } from '../../model/PetDetails';

@Component({
  selector: 'app-advanced-search',
  templateUrl: './advanced-search.component.html',
  styleUrls: ['./advanced-search.component.css']
})

export class AdvancedSearchComponent implements OnInit {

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
  }

  onSearch(): void {
    const { type, breed, age, gender, location } = this.searchForm.value;

    this.petService.getPets().subscribe((pets: PetDetails[]) => {
      this.filteredPets = pets.filter(pet =>
        (!type || pet.breed.toLowerCase().includes(type.toLowerCase())) &&
        (!breed || pet.breed.toLowerCase().includes(breed.toLowerCase())) &&
        (!age || pet.age === +age) &&
        (!gender || pet.gender === gender) &&
        (!location || pet.location.toLowerCase().includes(location.toLowerCase()))
      );
    });
  }
}
