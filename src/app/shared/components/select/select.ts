import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-select',
  imports: [CommonModule],
  templateUrl: './select.html',
  styleUrl: './select.css',
})
export class Select implements OnInit{
  @Input() title:string = '';
  @Input() data:any[]= [];
  @Output() selectedValue = new EventEmitter()
  constructor(){}
  ngOnInit(): void {
  }
   detectChanges(event:any){
    this.selectedValue.emit(event);
  }
}
