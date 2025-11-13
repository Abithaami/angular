import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

type BusinessCategory = 'decoration' | 'catering' | 'cakes' | 'makeup' | 'mahendi' | 'photography' | 'venue' | 'entertainment' | 'other';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  errorMessage: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  currentStep: number = 1;
  totalSteps: number = 3;
  businessCategories: BusinessCategory[] = [
    'decoration', 
    'catering', 
    'cakes', 
    'makeup', 
    'mahendi', 
    'photography', 
    'venue', 
    'entertainment', 
    'other'
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      // Personal Details
      personalDetails: this.fb.group({
        fullName: ['', [Validators.required]],
        address: ['', [Validators.required]],
        nicOrPassport: ['', [Validators.required]],
        phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
      }),
      
      // Business Details
      businessDetails: this.fb.group({
        businessName: ['', [Validators.required]],
        category: ['', [Validators.required]],
        businessEmail: ['', [Validators.required, Validators.email]]
      }),
      
      // Account Details
      accountDetails: this.fb.group({
        username: ['', [Validators.required]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]]
      }, { validator: this.passwordMatchValidator })
    });
  }

  ngOnInit(): void {}

  passwordMatchValidator(g: FormGroup) {
    const password = g.get('password')?.value;
    const confirmPassword = g.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { 'mismatch': true };
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  get personalDetails() {
    return this.registerForm.get('personalDetails') as FormGroup;
  }

  get businessDetails() {
    return this.registerForm.get('businessDetails') as FormGroup;
  }

  get accountDetails() {
    return this.registerForm.get('accountDetails') as FormGroup;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const formData = {
        ...this.personalDetails.value,
        ...this.businessDetails.value,
        ...this.accountDetails.value
      };
      delete formData.confirmPassword; // Remove confirmPassword before submission
      
      console.log('Registration form submitted', formData);
      // After successful registration, you might want to redirect to login or dashboard
      // this.router.navigate(['/login']);
    }
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
