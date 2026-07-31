import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  images = [
  { src: '/assets/img/Field_Images_NutriSensX/12.jpg', alt: 'Nature Image 112', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/WhatsApp Image 2024-12-31 at 18.54.54_6a107d21.jpg', alt: 'Nature Image 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/deepGriha18-10-2.jpg', alt: 'NutriSensX 5', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/DSC_8318.JPG', alt: 'NutriSensX 6', category: 'nature' },
    { src: '/assets/img/Field_Images_NutriSensX/imag3.jpg', alt: 'Nature Image 1', category: 'nature' },
  

{ src: '/assets/img/Field_Images_NutriSensX/Nutrisens_on_field.jpg', alt: 'Nature Image 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/onground_soiltesting_AT.jpg', alt: 'Nature Image 1', category: 'nature' },

  
  { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-07-11 220738.png', alt: 'Nature Image 1', category: 'nature' },
    { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2023-10-25 052544.png', alt: 'Nature Image 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-03-18 065332.png', alt: 'Nature Image 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-03-18 065627.png', alt: 'Nature Image 1', category: 'nature' },
 
  { src: '/assets/img/Field_Images_NutriSensX/20230301_105740.jpg', alt: 'NutriSensX 2', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/boscogramin.jpeg', alt: 'NutriSensX 3', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/deep_griha_better_India1.jpg', alt: 'NutriSensX 4', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/farm_prosperity.jpg', alt: 'NutriSensX 7', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/gujarat3.jpg', alt: 'NutriSensX 10', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-03-04 222044.png', alt: 'NutriSensX 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/Gujarat_pic1.jpg', alt: 'NutriSensX 8', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/Gujarat2.jpg', alt: 'NutriSensX 9', category: 'nature' },

  

  { src: '/assets/img/Field_Images_NutriSensX/UPL1.jpg', alt: 'Nature Image 1', category: 'nature' }, 
 { src: '/assets/img/Field_Images_NutriSensX/Himachal2.jpg', alt: 'Nature Image 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/Himachal4.jpg', alt: 'Nature Image 1', category: 'nature' },

  { src: '/assets/img/Field_Images_NutriSensX/indorama2.jpg', alt: 'Nature Image 1', category: 'nature' },



  { src: '/assets/img/Field_Images_NutriSensX/Tushar_100_soil_test1.jpg', alt: 'Nature Image 1', category: 'nature' },

  { src: '/assets/img/Field_Images_NutriSensX/UPL2.jpg', alt: 'Nature Image 1', category: 'nature' },
  { src: '/assets/img/Field_Images_NutriSensX/WhatsApp Image 2024-11-25 at 19.21.56_edb55afd.jpg', alt: 'Nature Image 1', category: 'nature' },



    { src: '/assets/img/Field_Images_TerraPort/farmer_Terraport2.jpg', alt: 'Technology Image 1', category: 'technology' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_1.jpg', alt: 'Technology Image 2', category: 'technology' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_4.jpg', alt: 'Technology Image 2', category: 'technology' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_5.jpg', alt: 'Technology Image 2', category: 'technology' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_2.jpg', alt: 'Technology Image 2', category: 'technology' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_3.jpg', alt: 'Technology Image 2', category: 'technology' },

    { src: '/assets/img/Field_Images_TerraStation/Lettuce.JPG', alt: 'Animals Image 1', category: 'animals' },
    { src: '/assets/img/Field_Images_TerraStation/maize@iari.JPG', alt: 'Animals Image 2', category: 'animals' },
    { src: '/assets/img/Field_Images_TerraStation/Soilsens_station_1.JPG', alt: 'Animals Image 2', category: 'animals' },
    { src: '/assets/img/Field_Images_TerraStation/sugarcane1.jpg', alt: 'Animals Image 2', category: 'animals' },
    { src: '/assets/img/Field_Images_TerraStation/Grapes.jpg', alt: 'Animals Image 2', category: 'animals' },

    { src: '/assets/img/Meetings&Events/b8c28de140b1ee6ecb19dc5c15b88cfb162a6b25.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/e4f5d34364c86bd369043911fd66797699c6aab7.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20231213-WA0063.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20231213-WA0071.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20240929-WA0051.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0091.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0101.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241016-WA0001.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0092.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0094.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0095.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0097.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0102.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/eg_class1.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/eg_class2.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/empowering girls group.jpg', alt: 'Animals Image 2', category: 'meeting' },
   
    { src: '/assets/img/Meetings&Events/eg_class3.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/eg_class4.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20231213-WA0054.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0099.jpg', alt: 'Animals Image 2', category: 'meeting' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0100.jpg', alt: 'Animals Image 2', category: 'meeting' },
    // Add more images here
  ];

  selectedCategory = '*';  // Default category is 'All'
  isLightboxOpen = false;
  lightboxImageUrl: string = '';

  // Function to open the lightbox and set the image source
  openLightbox(imageSrc: string) {
    this.lightboxImageUrl = imageSrc;
    this.isLightboxOpen = true;
  }

  // Function to close the lightbox
  closeLightbox() {
    this.isLightboxOpen = false;
  }

  // Function to toggle zoom on the image
  toggleZoom(event: MouseEvent) {
    const image = event.target as HTMLElement;
    image.classList.toggle('zoomed');
  }

  // Function to zoom using the mouse wheel
  zoomWithWheel(event: WheelEvent) {
    const image = event.target as HTMLElement;
    const scaleAmount = event.deltaY > 0 ? 0.1 : -0.1;
    const currentScale = parseFloat(window.getComputedStyle(image).transform.split(',')[3] || '1');
    const newScale = Math.min(Math.max(0.5, currentScale + scaleAmount), 3);  // Limit zoom to range
    image.style.transform = `scale(${newScale})`;
  }

  // Function to filter images based on category
  filterImages(event: Event, category: string) {
    event.preventDefault();  // Prevent default link behavior
    this.selectedCategory = category;  // Set the selected category

    // You can add further logic to handle active class or UI update for the category
  }
}
