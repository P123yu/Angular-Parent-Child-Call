import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.html',
  styleUrl: './child-component.scss',
})
export class ChildComponent {
  // =================== Parent-Child Communication Example ===================

  @Input() childMessage: string = ''; // Receives data from parent
  @Output() messageEvent = new EventEmitter<string>(); // Sends events to parent

  sendMessage() {
    this.messageEvent.emit('Hello from the Child Component!');
  }

  @Input() userId!: number;

  ngOnChanges(changes: SimpleChanges) {
    // Check if a specific input changed
    if (changes['userId']) {
      const current = changes['userId'].currentValue;
      const previous = changes['userId'].previousValue;

      console.log(`User ID changed from ${previous} to ${current}`);

      // Perform logic: e.g., fetch new user data from a service
      this.loadUserDetails(current);
    }
  }

  loadUserDetails(userId: number) {
    console.log(`Loading details for user ID: ${userId}`);
  }

  // // Use @Input() with the setter to watch parent changes
  // // OR use it without @Input() to watch local changes!
  // @Input()
  // set username(value: string) {
  //   console.log('Intercepted value:', value);

  //   // 1. Perform logic (like data transformation)
  //   this._username = value.trim().toUpperCase();

  //   // 2. Trigger side effects (like an API call)
  //   this.fetchPermissions(this._username);
  // }

  // get username(): string {
  //   return this._username;
  // }

  // fetchPermissions(name: string) {
  //   console.log(Fetching data for ${name}...);
  // }

  // =================== Same Component State Change Detection Example ===================

  // ====================== Local State Change Detection Example ======================

  private _name: string = '';

  set name(value: string) {
    // this._name = value;
    this.doSomething(); // Logic runs every time 'name' is updated locally
  }

  get name(): string {
    console.log('Getter called, current name:', this._name);
    return this._name;
  }

  doSomething() {
    // console.log(`Name has been updated to: ${this._name}`); // Accessing the private variable directly to demonstrate it being called on local changes
    console.log(`Name has been updated to: ${this.name}`);  // Accessing via getter to demonstrate it being called on local changes
  }

  // this.name  for this you can use getter method to access the private variable and it will be called every time you access the name variable in the component, even if it's a local change. This allows you to perform logic whenever the name is accessed, regardless of whether it's updated from the parent or changed locally within the child component.
  // but for this._name you can't use getter method to access the private variable and it will not be called every time you access the name variable in the component, it will only be updated when the name is updated from the parent or changed locally within the child component. This allows you to perform logic whenever the name is updated, but not when it's accessed.

  handleName() {
    this.name = 'New Name';
  }
}
