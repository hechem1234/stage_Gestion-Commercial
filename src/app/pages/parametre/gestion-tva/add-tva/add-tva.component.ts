import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'vex-add-tva',
  templateUrl: './add-tva.component.html',
  styleUrls: ['./add-tva.component.scss']
})
export class AddTvaComponent {
  mainForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.mainForm = this.fb.group({
      taux_tva: [''],
      id: [''],
    });
  }

  ngOnInit(): void {

  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-tva/home']);
  }

  save() {
    const tva = this.mainForm.value;
    console.log('TVA à ajouter:', tva);

  }
}