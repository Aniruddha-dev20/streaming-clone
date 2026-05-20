import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  landingForm!: FormGroup;
  year = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.landingForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  login() {
    this.router.navigate(['/login']);
  }

  getStarted() {
    this.router.navigate(['/signup'], {
      queryParams: { email: this.landingForm.value.email }
    });
  }

  reasons = [
    {
      title: 'Enjoy on your TV',
      text: 'Watch on smart TVs, Playstation, Xbox, Chromcast, Apple TV, Blu-ray players and more.',
      icon: 'tv'
    },
    {
      title: 'Download your shows to watch offline',
      text: 'Save your favorites easily and always have something to watch.',
      icon: 'file_download'
    },
    {
      title: 'Watch everywhere',
      text: 'Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.',
      icon: 'devices'
    },
    {
      title: 'Create profiles for kids',
      text: 'Send kids on sdventures in a space made just for them - free with your membership.',
      icon: 'face'
    }
  ]

  faqs = [
    {
      question: 'what is DynamicVideo?',
      answer: 'DynamicVideo is a streaming service that offers a wide variety of award winning shows, movies, anime, documentaries and more.'
    },{
      question:'How much does DynamicVideo costs?',
      answer:'Plans start at ₹149 a month. No extra costs, No contracts.'
    },
    {
      question:'Where can i watch?',
      answer:'Watch anywhere, anytime. Sign in with your account to watch on the web or devices like smartphones, tablets, smart TVs and streaming devices.'
    },
    {
      question:'How do i cancel?',
      answer:'You can cancel your membership online in two clicks. there are no cancellation fees start or stp your account anytime.'
    },
    {
      question:'What can i watch on DynamicVideo?',
      answer:'A huge library of feature files, documentaries, anime, TV shows, DynamicVideo originals and more.'
    },
    {
      question:'Is DynamicVideo good for kids?',
      answer:'The Kids experience includes family friendly entertainment with potential controls to restrict content by authority rating.'
    },
  ]

}
