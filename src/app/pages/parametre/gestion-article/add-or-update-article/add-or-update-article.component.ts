import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'vex-add-or-update-article',
  templateUrl: './add-or-update-article.component.html',
  styleUrls: ['./add-or-update-article.component.scss']
})
export class AddOrUpdateArticleComponent {
  mainForm!: FormGroup;
   articles: any[] = [];
 
  constructor(private fb:FormBuilder,private router:Router){
   
  }
  
  ngOnInit():void{this.initmainform()}


    initmainform(): void {
    this.mainForm = this.fb.group({
      id_article: [''],
      nom_article: [''],
      unite: [''],
      tva: [''],
      marque: [''],
      famille_article: [''],
      categorie: ['']
    });
  }
  fermerAdd():void{
    this.router.navigate(['/pages/param-article/home']);
  }
    onSubmit(): void {
    if (this.mainForm.valid) {
      this.articles.push(this.mainForm.value);
      console.log("Article ajouté :", this.mainForm.value);
      console.log("Liste des articles :", this.articles);
      this.fermerAdd();
    }
  }
}