import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'vex-add-code-art-equi',
  templateUrl: './add-code-art-equi.component.html',
  styleUrls: ['./add-code-art-equi.component.scss']
})
export class AddCodeArtEquiComponent {
  mainForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initmainform();
  }

  initmainform(): void {
    this.mainForm = this.fb.group({
      idcode_art_equi: [''],
      id_article: [''],
      code_fornisseur: [''],
      redf_frs: ['']
    });
  }

  fermerAdd(): void {
    this.router.navigate(['/pages/param-code-art-equi/home']);
  }

  save() {
    const codeArtEqui = this.mainForm.value;
    console.log('Code Article Equi à ajouter:', codeArtEqui);
    // Ici vous pouvez ajouter la logique pour enregistrer
  }
}