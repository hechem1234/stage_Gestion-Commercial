import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'vex-add-or-update-type-compte',
  templateUrl: './add-or-update-type-compte.component.html',
  styleUrls: ['./add-or-update-type-compte.component.scss']
})
export class AddOrUpdateTypeCompteComponent implements OnInit {
  compteForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AddOrUpdateTypeCompteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this.compteForm = this.fb.group({
      iDtype_compte: [{ value: '', disabled: true }],
      libelle: ['', Validators.required],
    });

    if (this.data?.compte) {
      this.compteForm.patchValue(this.data.compte);
    }
  }

AddOrUpdateTypeCompte() {
  if (this.compteForm.valid) {
    const formValue = this.compteForm.getRawValue();
    
    if (this.data?.compte) {
      // Modification - envoie l'objet complet
      this.dialogRef.close({
        iDtype_compte: formValue.iDtype_compte,
        libelle: formValue.libelle
      });
    } else {
      // Ajout - envoie seulement le libellé
      this.dialogRef.close({ 
        libelle: formValue.libelle 
      });
    }
  }
}

}
