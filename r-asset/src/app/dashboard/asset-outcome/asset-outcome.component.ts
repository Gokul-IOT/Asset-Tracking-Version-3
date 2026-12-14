import { Component, ViewChild } from '@angular/core';
import { NgModule } from "@angular/core";
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { ApexGrid, NgApexchartsModule } from "ng-apexcharts";
import {
  ChartComponent,
  ApexChart,
  ApexAxisChartSeries,
  ApexTitleSubtitle,
  ApexDataLabels,
  ApexFill,
  ApexYAxis,
  ApexXAxis,
  ApexTooltip,
  ApexMarkers,
  ApexAnnotations,
  ApexStroke
} from "ng-apexcharts";
import {data} from './series-data';
import { DashboardService } from '../service/dashboard.service';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  title: ApexTitleSubtitle;
  fill: ApexFill;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  tooltip: ApexTooltip;
  stroke: ApexStroke;
  grid: ApexGrid;
  annotations: ApexAnnotations;
  colors: any;
  toolbar: any;
};

// type UpdateOption = "1m" | "6m" | "1y" | "1yd" | "all";

@Component({
  selector: 'app-asset-outcome',
  standalone: true,
  imports: [NgApexchartsModule,MatButtonModule,MatCardModule],
  templateUrl: './asset-outcome.component.html',
  styleUrls: ['./asset-outcome.component.css']
})
export class AssetOutcomeComponent {
  @ViewChild("chart", { static: false })
  chart!: ChartComponent;
  public chartOptions!: Partial<ChartOptions>;

  apiData: any;

  constructor(private service:DashboardService) {

    this.chartOptions = {
      series: [],
      chart: {
        height: 290,
        type: "area",
        zoom: {
          enabled: true
        },
        toolbar: {
          show: true,
        }
      },
      xaxis:{
       categories: [] ,
      },
      annotations: {
        yaxis: [
          {

            label: {

              style: {
                color: "#fff",
                background: "#00E396"
              }
            }
          }
        ],
        xaxis:[
        {

        label: {

                style: {
                  color: "#fff",
                  background: "#775DD0"
                }
              }
            }
        ]
      },
      dataLabels: {
        enabled: false
      },
      markers: {
        size: 0
      },

      tooltip: {

      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.9,
          stops: [0, 100]
        }
      }
    };

    this.initChart();
  }



  initChart(): void {

    this.service.postdata('virtualreport/outwards').subscribe(res =>{
      this.apiData = res


   let data = this.apiData
   let len = data.length
   console.log(data)
   let labelArray: any=[];
   let outArray=[];

   for(let i=0; i<len; i++){
       labelArray.push(data[i].month)
       outArray.push(data[i].outwards)
   }
console.log(outArray)

    this.chartOptions = {
      series: [{
        name:'Count:',
        data: outArray,
        color: '#f76c6c',
      }],


      chart: {
        height: 290,
              type: "area",
              zoom: {
                enabled: false
              },
              toolbar: {
                show: false,
              }
      },
      xaxis:{
       categories: labelArray ,
      },
      annotations: {
        yaxis: [
          {

            label: {

              style: {
                color: "#fff",
                background: "#00E396"
              }
            }
          }
        ],
        xaxis:[
        {

        label: {

                style: {
                  color: "#fff",
                  background: "#775DD0"
                }
              }
            }
        ]
      },
      dataLabels: {
        enabled: false
      },
      markers: {
        size: 0
      },

      tooltip: {

      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.9,
          stops: [0, 100]
        }
      }
    };
  })
  }
}
