import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService, Serie } from '../series';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-list.html',
  styleUrls: ['./series-list.css']
})
export class SeriesList implements OnInit {

  series: Serie[] = [];
  seasonAverage: number = 0;
  selectedSerie?: Serie;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data;
      this.seasonAverage = this.getSeasonAverage();
    });
  }

  getSeasonAverage(): number {
    let total = 0;
    this.series.forEach(s => total += s.seasons);
    return Math.round(total / this.series.length);
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}