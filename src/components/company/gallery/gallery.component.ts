import { Component, OnInit, HostListener } from '@angular/core';

export interface GalleryImage {
  src: string;
  alt: string;
  category: 'nutrisensx' | 'terraport' | 'terrastation' | 'meeting';
  title?: string;
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  images: GalleryImage[] = [
    // NutriSensX Images (26 items)
    { src: '/assets/img/Field_Images_NutriSensX/12.jpg', alt: 'NutriSensX Lab-on-the-Farm Testing', category: 'nutrisensx', title: 'NutriSensX Field Test' },
    { src: '/assets/img/Field_Images_NutriSensX/WhatsApp Image 2024-12-31 at 18.54.54_6a107d21.jpg', alt: 'NutriSensX On-Field Soil Analysis', category: 'nutrisensx', title: 'NutriSensX Soil Analysis' },
    { src: '/assets/img/Field_Images_NutriSensX/deepGriha18-10-2.jpg', alt: 'NutriSensX Demonstration at DeepGriha', category: 'nutrisensx', title: 'NutriSensX DeepGriha Project' },
    { src: '/assets/img/Field_Images_NutriSensX/DSC_8318.JPG', alt: 'NutriSensX Rapid Soil Testing Kit', category: 'nutrisensx', title: 'NutriSensX Testing Kit' },
    { src: '/assets/img/Field_Images_NutriSensX/imag3.jpg', alt: 'NutriSensX Farmer Guidance Program', category: 'nutrisensx', title: 'Farmer Guidance' },
    { src: '/assets/img/Field_Images_NutriSensX/Nutrisens_on_field.jpg', alt: 'NutriSensX Deployment in Farm', category: 'nutrisensx', title: 'Farm Deployment' },
    { src: '/assets/img/Field_Images_NutriSensX/onground_soiltesting_AT.jpg', alt: 'On-Ground Soil Testing Session', category: 'nutrisensx', title: 'On-Ground Soil Testing' },
    { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-07-11 220738.png', alt: 'NutriSensX Digital Soil Card', category: 'nutrisensx', title: 'Digital Soil Health Card' },
    { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2023-10-25 052544.png', alt: 'NutriSensX Analytical Report', category: 'nutrisensx', title: 'Nutrient Analysis Report' },
    { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-03-18 065332.png', alt: 'NutriSensX Mobile Integration', category: 'nutrisensx', title: 'Mobile App Interface' },
    { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-03-18 065627.png', alt: 'Soil Testing Dashboard', category: 'nutrisensx', title: 'Soil Testing Dashboard' },
    { src: '/assets/img/Field_Images_NutriSensX/20230301_105740.jpg', alt: 'Field Soil Sampling', category: 'nutrisensx', title: 'Field Soil Sampling' },
    { src: '/assets/img/Field_Images_NutriSensX/boscogramin.jpeg', alt: 'Bosco Gramin Soil Initiative', category: 'nutrisensx', title: 'Bosco Gramin Initiative' },
    { src: '/assets/img/Field_Images_NutriSensX/deep_griha_better_India1.jpg', alt: 'Better India Soil Mission', category: 'nutrisensx', title: 'Soil Mission Drive' },
    { src: '/assets/img/Field_Images_NutriSensX/farm_prosperity.jpg', alt: 'Farm Prosperity Program', category: 'nutrisensx', title: 'Farm Prosperity Drive' },
    { src: '/assets/img/Field_Images_NutriSensX/gujarat3.jpg', alt: 'Gujarat Soil Testing Camp', category: 'nutrisensx', title: 'Gujarat Testing Camp' },
    { src: '/assets/img/Field_Images_NutriSensX/Screenshot 2024-03-04 222044.png', alt: 'NutriSensX Field Results', category: 'nutrisensx', title: 'Field Results Verification' },
    { src: '/assets/img/Field_Images_NutriSensX/Gujarat_pic1.jpg', alt: 'Farmer Training Gujarat', category: 'nutrisensx', title: 'Farmer Training Session' },
    { src: '/assets/img/Field_Images_NutriSensX/Gujarat2.jpg', alt: 'Gujarat Soil Health Drive', category: 'nutrisensx', title: 'Soil Health Drive' },
    { src: '/assets/img/Field_Images_NutriSensX/UPL1.jpg', alt: 'UPL Soil Testing Collaboration', category: 'nutrisensx', title: 'UPL Partnership Project' }, 
    { src: '/assets/img/Field_Images_NutriSensX/Himachal2.jpg', alt: 'Himachal Apple Orchard Soil Testing', category: 'nutrisensx', title: 'Himachal Orchard Test' },
    { src: '/assets/img/Field_Images_NutriSensX/Himachal4.jpg', alt: 'Himachal Farmers Engagement', category: 'nutrisensx', title: 'Farmer Engagement Drive' },
    { src: '/assets/img/Field_Images_NutriSensX/indorama2.jpg', alt: 'Indorama Soil Health Workshop', category: 'nutrisensx', title: 'Indorama Workshop' },
    { src: '/assets/img/Field_Images_NutriSensX/Tushar_100_soil_test1.jpg', alt: '100+ Soil Testing Milestone', category: 'nutrisensx', title: '100+ Soil Test Milestone' },
    { src: '/assets/img/Field_Images_NutriSensX/UPL2.jpg', alt: 'UPL On-Farm Soil Demonstration', category: 'nutrisensx', title: 'UPL On-Farm Demo' },
    { src: '/assets/img/Field_Images_NutriSensX/WhatsApp Image 2024-11-25 at 19.21.56_edb55afd.jpg', alt: 'NutriSensX Laboratory Test', category: 'nutrisensx', title: 'NutriSensX Lab Test' },

    // TerraPort Images (6 items)
    { src: '/assets/img/Field_Images_TerraPort/farmer_Terraport2.jpg', alt: 'TerraPort Portable Moisture Meter with Farmer', category: 'terraport', title: 'TerraPort Farmer Demo' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_1.jpg', alt: 'TerraPort On-Field Installation', category: 'terraport', title: 'TerraPort On-Field Setup' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_4.jpg', alt: 'TerraPort Precision Sensor Measurement', category: 'terraport', title: 'Precision Sensor Test' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_5.jpg', alt: 'TerraPort Moisture Tracking', category: 'terraport', title: 'Moisture Measurement' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_2.jpg', alt: 'TerraPort Portable Unit', category: 'terraport', title: 'Portable Sensor Unit' },
    { src: '/assets/img/Field_Images_TerraPort/portable_onfield_3.jpg', alt: 'TerraPort Real-time Field Reading', category: 'terraport', title: 'Real-Time Field Reading' },

    // TerraStation Images (5 items)
    { src: '/assets/img/Field_Images_TerraStation/Lettuce.JPG', alt: 'TerraStation Installed in Lettuce Farm', category: 'terrastation', title: 'Lettuce Farm Installation' },
    { src: '/assets/img/Field_Images_TerraStation/maize@iari.JPG', alt: 'TerraStation Weather Station at IARI Maize Farm', category: 'terrastation', title: 'IARI Maize Farm Deployment' },
    { src: '/assets/img/Field_Images_TerraStation/Soilsens_station_1.JPG', alt: 'SoilSens TerraStation Weather Monitoring Node', category: 'terrastation', title: 'TerraStation Node Setup' },
    { src: '/assets/img/Field_Images_TerraStation/sugarcane1.jpg', alt: 'TerraStation Automated Irrigation in Sugarcane Farm', category: 'terrastation', title: 'Sugarcane Farm Monitoring' },
    { src: '/assets/img/Field_Images_TerraStation/Grapes.jpg', alt: 'TerraStation Weather Monitoring in Grape Vineyard', category: 'terrastation', title: 'Vineyard Weather Node' },

    // Meetings & Events Images (21 items)
    { src: '/assets/img/Meetings&Events/b8c28de140b1ee6ecb19dc5c15b88cfb162a6b25.jpg', alt: 'Agritech Innovation Summit Presentation', category: 'meeting', title: 'Agritech Innovation Summit' },
    { src: '/assets/img/Meetings&Events/e4f5d34364c86bd369043911fd66797699c6aab7.jpg', alt: 'Cisco Krishi Mangal Accelerator Event', category: 'meeting', title: 'Cisco Krishi Mangal Event' },
    { src: '/assets/img/Meetings&Events/IMG-20231213-WA0063.jpg', alt: 'SoilSens Research Exhibition Showcase', category: 'meeting', title: 'Research Exhibition' },
    { src: '/assets/img/Meetings&Events/IMG-20231213-WA0071.jpg', alt: 'IIT Bombay Incubator Delegation Visit', category: 'meeting', title: 'IIT Bombay Delegation Visit' },
    { src: '/assets/img/Meetings&Events/IMG-20240929-WA0051.jpg', alt: 'Social Alpha Agritech Workshop', category: 'meeting', title: 'Social Alpha Workshop' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0091.jpg', alt: 'Farmer FPO Leadership Conference', category: 'meeting', title: 'FPO Leadership Conference' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0101.jpg', alt: 'National Precision Agriculture Panel', category: 'meeting', title: 'National Precision Panel' },
    { src: '/assets/img/Meetings&Events/IMG-20241016-WA0001.jpg', alt: 'Agri Innovation Excellence Award Ceremony', category: 'meeting', title: 'Agri Excellence Awards' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0092.jpg', alt: 'Global Sustainability Summit Meet', category: 'meeting', title: 'Sustainability Summit' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0094.jpg', alt: 'SoilSens Team Technical Exchange', category: 'meeting', title: 'Team Technical Exchange' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0095.jpg', alt: 'State Agriculture Ministry Meeting', category: 'meeting', title: 'Ministry Stakeholders Meet' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0097.jpg', alt: 'Precision Farming International Expo', category: 'meeting', title: 'International Expo Showcase' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0102.jpg', alt: 'Field Technology Demonstration Workshop', category: 'meeting', title: 'Field Tech Demo Workshop' },
    { src: '/assets/img/Meetings&Events/eg_class1.jpg', alt: 'Empowering Girls Science & Tech Class 1', category: 'meeting', title: 'STEM Education Initiative 1' },
    { src: '/assets/img/Meetings&Events/eg_class2.jpg', alt: 'Empowering Girls Science & Tech Class 2', category: 'meeting', title: 'STEM Education Initiative 2' },
    { src: '/assets/img/Meetings&Events/empowering girls group.jpg', alt: 'Empowering Girls Group Community Session', category: 'meeting', title: 'Empowering Girls Community' },
    { src: '/assets/img/Meetings&Events/eg_class3.jpg', alt: 'Empowering Girls Science & Tech Class 3', category: 'meeting', title: 'STEM Education Initiative 3' },
    { src: '/assets/img/Meetings&Events/eg_class4.jpg', alt: 'Empowering Girls Science & Tech Class 4', category: 'meeting', title: 'STEM Education Initiative 4' },
    { src: '/assets/img/Meetings&Events/IMG-20231213-WA0054.jpg', alt: 'SoilSens Founders Industry Address', category: 'meeting', title: 'Founders Keynote Address' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0099.jpg', alt: 'Agritech Startups Ecosystem Meet', category: 'meeting', title: 'Agritech Ecosystem Meet' },
    { src: '/assets/img/Meetings&Events/IMG-20241231-WA0100.jpg', alt: 'International Delegation Lab Tour', category: 'meeting', title: 'International Lab Tour' }
  ];

  filteredImages: GalleryImage[] = [];
  selectedCategory: string = '*';
  
  // Lightbox State
  isLightboxOpen: boolean = false;
  currentLightboxIndex: number = 0;
  isZoomed: boolean = false;

  // Filter definitions for navigation
  filters = [
    { id: '*', label: 'All' },
    { id: 'nutrisensx', label: 'NutriSensX' },
    { id: 'terraport', label: 'TerraPort' },
    { id: 'terrastation', label: 'TerraStation' },
    { id: 'meeting', label: 'Meetings & Events' }
  ];

  categoryLabels: { [key: string]: string } = {
    '*': 'All',
    'nutrisensx': 'NutriSensX',
    'terraport': 'TerraPort',
    'terrastation': 'TerraStation',
    'meeting': 'Meetings & Events'
  };

  ngOnInit() {
    this.filterImages('*');
  }

  // Get image count for a given filter category
  getCategoryCount(categoryId: string): number {
    if (categoryId === '*') {
      return this.images.length;
    }
    const catLower = categoryId.toLowerCase();
    return this.images.filter(img => img.category.toLowerCase() === catLower).length;
  }

  get currentCategoryLabel(): string {
    return this.categoryLabels[this.selectedCategory.toLowerCase()] || 'All';
  }

  // Filter Images Handler
  filterImages(category: string) {
    this.selectedCategory = category;
    
    if (!category || category === '*') {
      this.filteredImages = [...this.images];
    } else {
      const catLower = category.toLowerCase();
      this.filteredImages = this.images.filter(
        img => img.category.toLowerCase() === catLower
      );
    }
  }

  trackBySrc(index: number, item: GalleryImage): string {
    return item.src;
  }

  // Lightbox Methods
  openLightbox(index: number) {
    this.currentLightboxIndex = index;
    this.isLightboxOpen = true;
    this.isZoomed = false;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox() {
    this.isLightboxOpen = false;
    this.isZoomed = false;
    document.body.style.overflow = 'auto';
  }

  nextImage(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    if (this.filteredImages.length > 0) {
      this.currentLightboxIndex = (this.currentLightboxIndex + 1) % this.filteredImages.length;
      this.isZoomed = false;
    }
  }

  prevImage(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    if (this.filteredImages.length > 0) {
      this.currentLightboxIndex =
        (this.currentLightboxIndex - 1 + this.filteredImages.length) % this.filteredImages.length;
      this.isZoomed = false;
    }
  }

  toggleZoom(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.isZoomed = !this.isZoomed;
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (!this.isLightboxOpen) return;

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.nextImage();
    } else if (event.key === 'ArrowLeft') {
      this.prevImage();
    }
  }
}