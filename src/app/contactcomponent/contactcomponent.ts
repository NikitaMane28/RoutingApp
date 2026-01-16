import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-contactcomponent',
  imports: [RouterLink],
  templateUrl: './contactcomponent.html',
  styleUrl: './contactcomponent.css',
})
export class Contactcomponent {

  constructor(private router:Router){
    
        console.log("ContactComponent");
      

  }gotologin(){
    this.router.navigate(['/login']);
  }

}
