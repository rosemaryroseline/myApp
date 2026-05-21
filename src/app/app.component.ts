import { Component } from '@angular/core';
import { FormBuilder, FormGroup, RequiredValidator, Validators } from '@angular/forms';
import { ShareService } from './share.service';
import { __values } from 'tslib';

export interface User{
Name?:string
Email?:string
Number?:string
Salary?:string
Department?:string
}
@Component({
  selector: 'app-root',
 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'myApp';
selectType:string=" ";

 myForm!:FormGroup
 MyData:User[]=[]
  constructor(private fb:FormBuilder,private serivce:ShareService){
this.myForm=fb.group({
  Name:['',Validators.required],
  Email:['',Validators.required],
  Number:['',Validators.required],
  Salary:['',Validators.required],
  Department:['',Validators.required]
})

  }
  ngOnInit(){
    this.Get();
  }
  onSubmit(){
if(this.myForm.valid){
this.serivce.Add(this.myForm.value).subscribe({
  next:()=>{

    console.log("data")

  },error:(err)=>{
    console.log(err);
  }
})
}
  }

  Get(){
    this.serivce.get().subscribe({
      next:(data:User[])=>{
        this.MyData=data;
    console.log(data)
      },error:(err)=>{
        console.log(err)
      }
    })
  }
}