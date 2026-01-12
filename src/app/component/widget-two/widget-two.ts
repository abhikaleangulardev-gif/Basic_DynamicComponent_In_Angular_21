import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-widget-two',
  imports: [],
  templateUrl: './widget-two.html',
  styleUrl: './widget-two.css',
})
export class WidgetTwo implements OnChanges {
  @Input('name') name: String | undefined;
  ngOnChanges(changes: SimpleChanges): void {

  }
}
