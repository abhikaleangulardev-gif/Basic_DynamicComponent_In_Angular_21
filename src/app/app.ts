import { CommonModule } from '@angular/common';
import { Component, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { WidgetOne } from './component/widget-one/widget-one';
import { WidgetTwo } from './component/widget-two/widget-two';

// how to create in component configuration files:-
const componentConfiguration = [
  {
    component: () => import('./component/widget-one/widget-one').then(m => m.WidgetOne),
    name: 'widget one - abhishek',
    input: { name: 'abhishek' }
  },
  {
    component: () => import('./component/widget-two/widget-two').then(m => m.WidgetTwo),
    name: 'widget two - mohit',
    input: { name: 'mohit' }
  }
]


@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basicDynamicComponent');

  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;


  createComponentBasedOnConfiguration() {
    componentConfiguration.forEach(async (componentConfig) => {
      const componentInstance = await componentConfig.component();
      const componentRef = this.container.createComponent(componentInstance);

      //getting name value
      Object.entries(componentConfig.input).forEach(([key, value]) => {
        componentRef.setInput(key, value);
      });
    })
  }


  // This is a dynamic component
  // createComponent() {
  //   this.container.clear();
  //   const myWidgetOne = this.container.createComponent(WidgetOne);
  //   // myWidgetOne.instance.name = 'abhishek';
  //   myWidgetOne.setInput('name', 'abhishek');
  //   const myWidgetTwo = this.container.createComponent(WidgetTwo);
  //   // myWidgetTwo.instance.name = 'mohit';
  //   myWidgetTwo.setInput('name', 'mohit');
  // }

}
