import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatSliderModule} from '@angular/material/slider';
import { ThemePalette } from '@angular/material/core';
import {MatProgressBarModule, ProgressBarMode} from '@angular/material/progress-bar';
import { DashboardService } from '../service/dashboard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-items-category',
  standalone: true,
  imports: [MatButtonModule, MatCardModule,MatSliderModule,MatProgressBarModule,CommonModule],
  templateUrl: './items-category.component.html',
  styleUrls: ['./items-category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemsCategoryComponent {
  @Input() property1 = "Default";
  items: any;
  item: any;
  color =  '#da2020'
  mode:ProgressBarMode  = 'buffer';
  value :any;



    constructor(private service: DashboardService){}

    ngOnInit(){

      this.service.postdata("overview/categorytotal").subscribe(res=>{
        this.items = res.Category_Wise

        this.item = res.TotalCount
      // this.service.GET().subscribe(res=>{
      //     this.items = res.Category_Wise
        console.log(this.items)


       });
    }
}
