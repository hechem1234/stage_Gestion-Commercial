import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'vex-add-or-update-compte',
  templateUrl: './add-or-update-compte.component.html',
  styleUrls: ['./add-or-update-compte.component.scss']
})
export class AddOrUpdateCompteComponent {
  compteForm!: FormGroup;
  typesComptes = []
  constructor(private fb: FormBuilder) {
    this.compteForm = this.fb.group({
      code_compte: ['', Validators.required],
      libelle_compte: ['', Validators.required],
      principal: [true],
      cle_rib: [''],
      adresse: [''],
      ville: [''],
      code_comptable: [''],
      banque: [''],
      idtype_compte: [null]
    });
  }

  AddOrUpdateCompte(){

  }
}
