import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Example of a shared component (optional)
import { HeaderComponent } from './components/header/header';
import { Spinner } from './components/spinner/spinner';
import { Select } from './components/select/select';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    HeaderComponent,
    Spinner,
    Select
  ],
  exports: [
    // export everything you want available elsewhere
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    HeaderComponent,
    Spinner,
    Select
  ]
})
export class SharedModule { }
