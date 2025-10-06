import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-dynamic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './dynamic-page.component.html',
  styleUrl: './dynamic-page.component.scss'
})
export class DynamicPageComponent {
 private fb = inject(FormBuilder);
 formUtils = FormUtils;

 myForm: FormGroup = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(3)]],
  favoriteGames: this.fb.array([
    ['Metal Gear', Validators.required],
    ['Ghost recon breakpoint', Validators.required]
  ],
  Validators.minLength(3)
)
 });

 newFavorite = this.fb.control('', Validators.required);

 get favoriteGames(){
  return this.myForm.get('favoriteGames') as FormArray;
 }

 isValidFieldInArrray(formArray: FormArray, index: number){
  return formArray.controls[index].errors && formArray.controls[index].touched;
 }

  onAddToFavorites(){
  if(this.newFavorite.invalid) return;
  const newGame = this.newFavorite.value;
  this.favoriteGames.push(
    this.fb.control(newGame, Validators.required)
  );
  this.newFavorite.reset();
 }          

  onDeleteFavorite(index: number){
  this.favoriteGames.removeAt(index);
  }

  onSubmit(){
  if(this.myForm.invalid){
    this.myForm.markAllAsTouched();
    return;
  }
}
  
}
