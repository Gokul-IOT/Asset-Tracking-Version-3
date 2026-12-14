import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { CustDetailsComponent } from './cust-details/cust-details.component';
import { HourlyDispatchComponent } from './hourly-dispatch/hourly-dispatch.component';
import { ItemsCategoryComponent } from './items-category/items-category.component';
import { AssetTableComponent } from './asset-table/asset-table.component';
import { MonthlyDispatchComponent } from './monthly-dispatch/monthly-dispatch.component';
import { AssetOutcomeComponent } from './asset-outcome/asset-outcome.component';
import { RecentTransactionsComponent } from './recent-transactions/recent-transactions.component';
import { DatePipe } from '@angular/common';
import { DashboardService } from './service/dashboard.service';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, CustDetailsComponent, HourlyDispatchComponent, TableModule,
     ItemsCategoryComponent,AssetTableComponent, MonthlyDispatchComponent, AssetOutcomeComponent,RecentTransactionsComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

load: boolean = true
cards: any;
bcnDetails: any;
date=new Date()
pipe= new DatePipe("en-US")

constructor(private service:DashboardService)
  {
    let today = new Date(); 
    today.setDate(today.getDate());

    let CurrDate = {"date": this.pipe.transform(today,"YYYY-MM-dd") }
    this.service.postData('overview/dashboard',CurrDate).subscribe(res =>{
      this.cards = res.Cards
    });

    this.service.postdata('overview/assets_count').subscribe(res =>{
      this.bcnDetails = res
    
    })
  
  }
  
ngOnInIt(){
  window.scroll(0,0);

 
}

}
