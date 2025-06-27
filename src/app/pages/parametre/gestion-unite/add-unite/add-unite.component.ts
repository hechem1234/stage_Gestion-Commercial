import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'vex-add--unite',
  templateUrl: './add-unite.component.html',
  styleUrls: ['./add-unite.component.scss']
})
export class AddUniteComponent {
  mainForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.mainForm = this.fb.group({
      id: [''],
      unite: ['']
    });
  }

  ngOnInit(): void {

  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-unite/home']);
  }

  save() {
    const unite = this.mainForm.value;
    console.log('Unité à ajouter:', unite);

  }
}