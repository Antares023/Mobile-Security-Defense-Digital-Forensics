import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { addIcons } from 'ionicons';
import {
  warning,
  shieldCheckmark,
  location,
  informationCircle
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class HomePage {
  // Login credentials
  username: string = '';
  password: string = '';

  // Fake GPS toggle
  isFakeGPS: boolean = false;

  // Location data
  currentLat: number = 0;
  currentLng: number = 0;
  locationName: string = 'Menunggu lokasi...';

  // API Base URL
  private API_URL = 'http://localhost:3000/api';

  // Daftar lokasi palsu untuk simulasi Fake GPS
  private fakeLocations = [
    { name: 'Taman Bungkul, Surabaya', lat: -7.289167, lng: 112.738889 },
    { name: 'Monumen Bambu Runcing, Surabaya', lat: -7.245556, lng: 112.738056 },
    { name: 'Kebun Binatang Surabaya', lat: -7.318889, lng: 112.730556 },
    { name: 'Tugu Pahlawan, Surabaya', lat: -7.245833, lng: 112.738056 },
    { name: 'Pantai Kenjeran, Surabaya', lat: -7.213611, lng: 112.788889 },
    { name: 'Jembatan Suramadu', lat: -7.186944, lng: 112.788889 },
    { name: 'Ciputra Waterpark, Surabaya', lat: -7.285556, lng: 112.628889 },
    { name: 'Galaxy Mall, Surabaya', lat: -7.320833, lng: 112.728889 }
  ];

  constructor(
    private http: HttpClient,
    private toastCtrl: ToastController
  ) {
    addIcons({
      warning,
      shieldCheckmark,
      location,
      informationCircle
    });

    // Get real location on init
    this.getCurrentLocation();
  }

  // ========== GET CURRENT LOCATION (Real GPS) ==========
  getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.currentLat = position.coords.latitude;
          this.currentLng = position.coords.longitude;

          // Get location name via reverse geocoding
          this.getLocationName(this.currentLat, this.currentLng);

          console.log('✅ Real GPS:', this.currentLat, this.currentLng);
        },
        (error) => {
          console.warn('⚠️ Geolocation error:', error.message);
          // Fallback ke lokasi default jika gagal
          this.currentLat = -7.250445;
          this.currentLng = 112.768845;
          this.locationName = 'Lokasi Default (Surabaya)';
        }
      );
    } else {
      console.warn('⚠️ Geolocation not supported');
      this.currentLat = -7.250445;
      this.currentLng = 112.768845;
      this.locationName = 'Lokasi Default (Surabaya)';
    }
  }

  // ========== REVERSE GEOCODING (Get Location Name) ==========
  getLocationName(lat: number, lng: number) {
    // Using Nominatim (OpenStreetMap) reverse geocoding API
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;

    this.http.get(url).subscribe({
      next: (response: any) => {
        const address = response.address;

        // Build location name from address components
        const parts = [];
        if (address.road) parts.push(address.road);
        if (address.suburb || address.neighbourhood) parts.push(address.suburb || address.neighbourhood);
        if (address.city || address.town || address.village) parts.push(address.city || address.town || address.village);

        this.locationName = parts.length > 0 ? parts.join(', ') : response.display_name;
        console.log('📍 Location name:', this.locationName);
      },
      error: (error) => {
        console.warn('⚠️ Reverse geocoding failed:', error);
        this.locationName = 'Lokasi Real GPS';
      }
    });
  }

  // ========== GENERATE RANDOM FAKE LOCATION ==========
  generateFakeLocation() {
    const randomIndex = Math.floor(Math.random() * this.fakeLocations.length);
    const fakeLocation = this.fakeLocations[randomIndex];

    this.currentLat = fakeLocation.lat;
    this.currentLng = fakeLocation.lng;
    this.locationName = fakeLocation.name + ' (FAKE GPS)';

    console.log('🎲 Fake GPS generated:', this.locationName);
  }

  // ========== TOGGLE FAKE GPS ==========
  onToggleFakeGPS() {
    if (this.isFakeGPS) {
      // Fake GPS ON → Generate random fake location
      this.generateFakeLocation();
    } else {
      // Fake GPS OFF → Get real location
      this.getCurrentLocation();
    }
  }

  // ========== LOGIN VULNERABLE (SQL Injection) ==========
  loginVulnerable() {
    const payload = {
      username: this.username,
      password: this.password
    };

    this.http.post(`${this.API_URL}/login-vulnerable`, payload).subscribe({
      next: (response: any) => {
        this.showToast(response.message, 'success');
        console.log('✅ Response:', response);
      },
      error: (error) => {
        const message = error.error?.message || 'Login gagal';
        this.showToast(message, 'danger');
        console.error('❌ Error:', error);
      }
    });
  }

  // ========== LOGIN SECURE (Prepared Statements) ==========
  loginSecure() {
    const payload = {
      username: this.username,
      password: this.password
    };

    this.http.post(`${this.API_URL}/login-secure`, payload).subscribe({
      next: (response: any) => {
        this.showToast(response.message, 'success');
        console.log('✅ Response:', response);
      },
      error: (error) => {
        const message = error.error?.message || 'Login gagal';
        this.showToast(message, 'danger');
        console.error('❌ Error:', error);
      }
    });
  }

  // ========== KIRIM LOKASI (Fake GPS Detection) ==========
  kirimLokasi() {
    const payload = {
      lat: this.currentLat,
      lng: this.currentLng,
      locationName: this.locationName,
      isMock: this.isFakeGPS
    };

    console.log('📍 Sending location:', payload);

    this.http.post(`${this.API_URL}/absen-lokasi`, payload).subscribe({
      next: (response: any) => {
        this.showToast(response.message, 'success');
        console.log('✅ Response:', response);
      },
      error: (error) => {
        const message = error.error?.message || 'Gagal mengirim lokasi';
        this.showToast(message, 'danger');
        console.error('❌ Error:', error);
      }
    });
  }

  // ========== TOAST NOTIFICATION ==========
  async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 3000,
      position: 'top',
      color: color
    });
    toast.present();
  }
}
