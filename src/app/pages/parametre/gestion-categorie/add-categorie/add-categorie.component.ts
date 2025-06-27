import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'vex-add-or-update-categorie',
  templateUrl: './add-categorie.component.html',
  styleUrls: ['./add-categorie.component.scss']
})
export class AddCategorieComponent {
  mainForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
        this.mainForm = this.fb.group({
      categorie: [''],
      designation: ['']
    });
  }

  ngOnInit(): void {

  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-categorie/home']);
  }

  save() {
    const categorie = this.mainForm.value;
    console.log('Catégorie à ajouter:', categorie);
    // Ici vous pouvez ajouter la logique pour enregistrer la catégorie
  }
}