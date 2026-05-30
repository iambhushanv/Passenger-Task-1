import { Component, OnInit } from '@angular/core';
import { Ipassenger } from '../../models/pass';
import { PassService } from '../../services/pass.service';


@Component({
  selector: 'app-pass-dahsboard',
  templateUrl: './pass-dahsboard.component.html',
  styleUrls: ['./pass-dahsboard.component.scss']
})
export class PassDahsboardComponent implements OnInit {
  getpassArr !: Array<Ipassenger>
 
  checkInArray !: Array<Ipassenger>
  constructor(
    private _passService : PassService
  ) { }

  ngOnInit(): void {
    this.fetchPass()
    this.getCheckInCount()
  }

  fetchPass(){
    this._passService.fetchPass()
    .subscribe({
      next : res => {
        this.getpassArr = res
      },
      error : err => {
        console.log(err);       
      }
    })

  }

    getCheckInCount(){
    this.checkInArray = this.getpassArr.filter( p => {
      return p.checkedIn
    })
  }

    getRemoveFlag(flag : boolean){
    this.getCheckInCount()
  }

  trackByFun(index :number, pass: Ipassenger){
return pass.id
  }

  


}
