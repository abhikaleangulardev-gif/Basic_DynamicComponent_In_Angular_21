import { Component, OnChanges, SimpleChanges,Input } from '@angular/core';

@Component({
  selector: 'app-widget-one',
  imports: [],
  templateUrl: './widget-one.html',
  styleUrl: './widget-one.css',
})
export class WidgetOne implements OnChanges {
  @Input('name') name: String | undefined;
  ngOnChanges(changes: SimpleChanges): void {
    console.log('change are happen!!!!');
  }
}
