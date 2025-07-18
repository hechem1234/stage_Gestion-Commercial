import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'vex-add-or-update-type-compte',
  templateUrl: './add-or-update-type-compte.component.html',
  styleUrls: ['./add-or-update-type-compte.component.scss']
})
export class AddOrUpdateTypeCompteComponent {
  compteForm!: FormGroup;
  typesComptes = []
  constructor(private fb: FormBuilder) {
    this.compteForm = this.fb.group({
      IDtype_compte: ['', Validators.required],
      libelle: ['', Validators.required],

    });
  }

  AddOrUpdateTypeCompte(){

  }
}
