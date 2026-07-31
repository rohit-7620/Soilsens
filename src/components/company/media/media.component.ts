import { Component, ViewChild, ElementRef } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


class MediaUrl {
  url: string = '';
  title: string = '';
}

@Component({
  selector: 'app-media',
  templateUrl: './media.component.html',
  styleUrls: ['./media.component.css']
})
export class MediaComponent {

  constructor(private sanitizer: DomSanitizer) {
    console.log('MediaComponent constructor called');
  }

  mediaUrls = [
    [{
      url: 'https://img.youtube.com/vi/wD9nAmTfN44/default.jpg',
      title: 'SHARK TANK INDIA - As Seen On India\'s Biggest Startup Show'
    },
    {
      url: 'https://img.youtube.com/vi/7SgMQxidI_E/default.jpg',
      title: 'Webinar on Agri Tech Startup Day 2 EDII PHBIF\'s Zoom Meeting'
    },
    {
      url: 'https://img.youtube.com/vi/gp6-_Psuj78/default.jpg',
      title: 'New technology in sugarcane farming - the use of sensors for watering'
    },
    {
      url: 'https://img.youtube.com/vi/YhwdPLRA_YM/default.jpg',
      title: 'Innovation India 2018'
    }],
    [{
      url: 'https://img.youtube.com/vi/k7Pk8s3mHLo/default.jpg',
      title: 'Speech at World AgTech Congress 2019'
    },
    {
      url: 'https://img.youtube.com/vi/oggLn4ABbAM/default.jpg',
      title: 'Affordable in house developed system for precise irrigation'
    },
    {
      url: 'https://img.youtube.com/vi/eVa5dIw7HYY/default.jpg',
      title: 'New soil monitoring system'
    }],
    [{
      url: 'https://img.youtube.com/vi/-5NjssFwffU/default.jpg',
      title: 'Soil Monitoring System'
    },
    {
      url: 'https://img.youtube.com/vi/WkdoIvupBcE/default.jpg',
      title: 'Eureka with Dr V. Ramgopal Rao'
    },
    {
      url: 'https://img.youtube.com/vi/7SgMQxidI_E/default.jpg',
      title: 'Webinar on Agri Tech Startup Day 2 EDII PHBIF\'s Zoom Meeting'
    }]
  ] as MediaUrl[][];

  get flattenedVideos(): MediaUrl[] {
    return this.mediaUrls.flat();
  }

  @ViewChild('videoContainer', { static: false })
  videoContainer!: ElementRef;



  getSanitizedURL(url: string) {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  getYouTubeWatchUrl(thumbnailUrl: string): string {
    // Extract video ID from thumbnail URL: https://img.youtube.com/vi/VIDEO_ID/default.jpg
    const videoId = thumbnailUrl.split('/')[4];
    return `https://www.youtube.com/watch?v=${videoId}`;
  }

  getYouTubeEmbedUrl(thumbnailUrl: string): SafeResourceUrl {
    // Extract video ID from thumbnail URL: https://img.youtube.com/vi/VIDEO_ID/default.jpg
    const videoId = thumbnailUrl.split('/')[4];
    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }



  // TrackBy function to prevent unnecessary re-renders
  trackByVideo(index: number, item: MediaUrl): string {
    return item.url;
  }

}
